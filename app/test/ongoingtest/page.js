'use client';

import { useEffect, useState, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import styles from '@/styles/test/test-ongoing.module.css';

const TYPE_LIST = ['air', 'house', 'storage', 'cook'];
const shuffleArray = (array) => {
  const newArray = [...array];
  for (let i = newArray.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
  }
  return newArray;
};

// 將主要邏輯移到新的組件中
function TestContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const q = parseInt(searchParams.get('q') || '1');
  const currentPage = q - 1;

  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [shuffledQuestions, setShuffledQuestions] = useState([]);

  // 初始化分數
  const [score, setScore] = useState({
    air: 0,
    house: 0,
    storage: 0,
    cook: 0,
  });

  // 取得題目
  useEffect(() => {
    fetch('/api/test/questions', {
      headers: {
        'X-Custom-Header': 'hapihapihapi'
      }
    })
      .then(res => res.json())
      .then(data => {
        // 在題目載入時就將所有題目的選項順序固定
        const shuffled = data.map(q => ({
          ...q,
          answers: shuffleArray(q.answers)
        }));
        setQuestions(data);
        setShuffledQuestions(shuffled);
        setLoading(false);
      });
  }, []);

  // 擋跳頁邏輯
  useEffect(() => {
    const saved = localStorage.getItem('psych-test-answers');
    const answers = saved ? JSON.parse(saved) : [];
    
    // 檢查題號是否有效
    if (!Number.isInteger(q) || q <= 0 || q > questions.length) {
      router.push('/test/ongoingtest?q=1');
      return;
    }

    // 檢查答案記錄
    if (!Array.isArray(answers)) {
      router.push('/test/');
      return;
    }

    // 如果不是第一題，檢查前一題是否已作答
    if (q > 1 && (!answers[q - 2])) {
      router.push('/test/');
      return;
    }
  }, [q, questions, router]);

  // 回答
  const handleAnswer = (type) => {
    // 更新分數
    const newScore = { ...score, [type]: score[type] + 1 };
    setScore(newScore);

    // 存答案
    const saved = localStorage.getItem('psych-test-answers');
    const answers = saved ? JSON.parse(saved) : [];
    answers[currentPage] = type;
    localStorage.setItem('psych-test-answers', JSON.stringify(answers));
    localStorage.setItem('psych-test-score', JSON.stringify(newScore));

    // 下一題或結果
    if (currentPage + 1 < questions.length) {
      router.push(`/test/ongoingtest?q=${currentPage + 2}`);
    } else {
      router.push('/test/result');
    }
  };

  // 初始化分數（每次進入第一題時重設）
  useEffect(() => {
    if (q === 1) {
      setScore({ air: 0, house: 0, storage: 0, cook: 0 });
      localStorage.setItem('psych-test-score', JSON.stringify({ air: 0, house: 0, storage: 0, cook: 0 }));
      localStorage.setItem('psych-test-answers', JSON.stringify([]));
    }
  }, [q]);

  if (loading) return <p className={styles.loading}>載入中...</p>;
  const qObj = shuffledQuestions[currentPage];
  if (!qObj) return <p className={styles.error}>題目不存在</p>;

  // 計算進度
  const progress = ((currentPage + 1) / questions.length) * 100;

  return (
    <div className={styles.test_wrapper}>
      {/* 網格背景 */}
      <div className={styles.gridBackground}/>
      
      {/* Nav Start */}
      <div className={styles.nav_container}>
        <div className={styles.nav_up}>
          <div className={styles.nav_up_logo_container}>
            <Link className={styles.nav_up_logo_clicker} href='/test/'>
              <Image className={styles.nav_up_logo} src='/images/bighouse_logo.png' alt='logo' width={100} height={100} quality={100} loading='eager'/>
            </Link>
          </div>
        </div>
        <div className={styles.nav_down}>
          <div className={styles.nav_down_title_container}>
            <div className={styles.nav_down_title}>
              東海大學工設系35屆 期中展 特設活動網站
            </div>
          </div>
        </div>
      </div>
      {/* Nav End */}

      {/* 進度條 */}
      <div className={styles.progress_bar}>
        <div 
          className={styles.progress_fill} 
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className={styles.test_container}>
        <div className={styles.question_number}>第 {q} 題</div>
        <div className={styles.question_text}>{qObj.question}</div>
        <div className={styles.answers_container}>
          {qObj.answers.map((ans, idx) => (
            <button 
              key={idx} 
              className={styles.answer_button}
              onClick={() => handleAnswer(ans.type)}
            >
              <span className={styles.answer_text}>{ans.label}</span>
              <Image 
                src="/icons/svg/arrow_right.svg"
                alt="arrow"
                width={24}
                height={24}
                className={styles.answer_arrow}
              />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

// 主頁面組件
export default function OngoingTestPage() {
  return (
    <Suspense fallback={<div className={styles.loading}>載入中...</div>}>
      <TestContent />
    </Suspense>
  );
}