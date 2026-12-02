// /app/result/page.js
'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { fillGrayOnError } from '@/lib/image-fallback';
import Link from 'next/link';
import styles from '@/styles/test/test-result.module.css';

import ArrowButtonLeft from '@/components/buttons/arrow_btn_left';

// 將 folderMap 移到組件外部，作為常數
const folderMap = {
  air: {
    folder: 'air',
    name: '空氣型好厝邊'
  },
  house: {
    folder: 'housing',  // 注意這裡是 housing 而不是 house
    name: '居住型好厝邊'
  },
  storage: {
    folder: 'storage',
    name: '收納型好厝邊'
  },
  cook: {
    folder: 'cook',
    name: '料理型好厝邊'
  }
};

// 獲取圖片類型名稱
const getImageType = (type) => {
  if (type === 'house') return 'housing';
  return type;
};

export default function ResultPage() {
  const router = useRouter();
  const [mounted, setMounted] = useState(false);
  const [answers, setAnswers] = useState([]);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const [name, setName] = useState('');
  const [recommendedWorks, setRecommendedWorks] = useState([]);
  const [typeDescription, setTypeDescription] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  // 優化獲取隨機推薦作品
  const getRandomWorks = async (type) => {
    try {
      setIsLoading(true);
      const folder = folderMap[type]?.folder;
      if (!folder) {
        console.error('無效的類型：', type);
        return;
      }

      const response = await fetch(`/api/test/recommendations?type=${folder}`);
      if (!response.ok) {
        throw new Error(`API 錯誤: ${response.status}`);
      }

      const data = await response.json();
      if (data.works && Array.isArray(data.works)) {
        // 確保所有作品都有有效的檔案名稱
        const validWorks = data.works.filter(work => 
          work && typeof work === 'string' && work.toLowerCase().endsWith('.jpg')
        );
        setRecommendedWorks(validWorks);
      } else {
        throw new Error('無效的推薦作品數據');
      }
    } catch (error) {
      console.error('獲取推薦作品列表失敗：', error);
      setRecommendedWorks([]); // 清空推薦作品列表
    } finally {
      setIsLoading(false);
    }
  };

  // 獲取類型描述
  const getTypeDescription = async (type) => {
    try {
      const response = await fetch(`/api/test/type-description?type=${type}`);
      const data = await response.json();
      if (data.description) {
        setTypeDescription(data.description);
      }
    } catch (error) {
      console.error('獲取類型描述失敗：', error);
    }
  };

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;

    const saved = localStorage.getItem('psych-test-answers');
    const savedName = localStorage.getItem('psych-test-name') || '';
    setName(savedName);
    if (!saved) {
      setError('尚未完成測驗，請先作答');
      return;
    }

    let parsedAnswers;
    try {
      parsedAnswers = JSON.parse(saved);
      if (!Array.isArray(parsedAnswers) || parsedAnswers.length < 5) {
        setError('尚未完成所有題目，請繼續測驗');
        return;
      }
    } catch (e) {
      setError('答案格式錯誤，請重新作答');
      return;
    }

    const fetchData = async () => {
      try {
        const questionsResponse = await fetch('/api/test/questions', {
          headers: {
            'X-Custom-Header': 'hapihapihapi'
          }
        });
        const questions = await questionsResponse.json();
        const summary = calculateResult(parsedAnswers);
        setAnswers(parsedAnswers);
        setResult(summary);
        
        // 獲取最高分數的類型後，立即獲取推薦作品和描述
        const highestType = getHighestScoreType(summary);
        await Promise.all([
          getRandomWorks(highestType),
          getTypeDescription(highestType)
        ]);
      } catch (error) {
        console.error('載入資料時發生錯誤：', error);
        setError('載入資料時發生錯誤，請重新整理頁面');
      }
    };

    fetchData();
  }, [mounted]);

  const calculateResult = (answers) => {
    const traits = {
      air: 0,
      house: 0,
      storage: 0,
      cook: 0
    };
    
    // 直接計算每個類型的得分
    answers.forEach(type => {
      if (type && traits.hasOwnProperty(type)) {
        traits[type]++;
      }
    });
    
    return traits;
  };

  // 計算最高分數的類型
  const getHighestScoreType = (result) => {
    const scores = Object.entries(result);
    const maxScore = Math.max(...scores.map(([_, score]) => score));
    const highestTypes = scores.filter(([_, score]) => score === maxScore);
    
    // 使用 folderMap 的鍵作為優先順序
    const priorityOrder = Object.keys(folderMap);
    const highestType = highestTypes.find(([type]) => 
      priorityOrder.indexOf(type) === Math.min(...highestTypes.map(([type]) => 
        priorityOrder.indexOf(type)
      ))
    );
    
    return highestType?.[0] || 'air'; // 提供預設值
  };

  if (!mounted) return null;
  if (error) return <p className={styles.error}>{error}</p>;
  if (!result) return <p className={styles.loading}>分析中...</p>;

  const highestType = getHighestScoreType(result);
  const currentType = folderMap[highestType];

  return (
    <div className={styles.test_wrapper}>
      {/* 網格背景 */}
      <div className={styles.gridBackground}/>
      
      {/* Nav Start */}
      <div className={styles.nav_container}>
        <div className={styles.nav_up}>
          <div className={styles.nav_up_logo_container}>
            <Link className={styles.nav_up_logo_clicker} href='/'>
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

      <div className={styles.result_container}>
        <h2 className={styles.result_title}>你的測驗結果</h2>
        
        <div className={styles.result_type} data-type={highestType}>
          {name || '神秘的匿名者'}，你是<br/>
          <div className={styles.result_type_name}>
            {currentType.name}
          </div>
        </div>

        {/* 類型描述區域 */}
        {typeDescription && (
          <div className={styles.type_description} data-type={highestType}>
            <div className={styles.description_content}>
              {typeDescription}
            </div>
          </div>
        )}

        {/* 結果圖片區域 */}
        <div className={styles.result_image_container}>
          <p className={styles.save_hint}>長按圖片可儲存至相簿分享！</p>
          <Image
            src={`/results/thuid35-result-saver-${getImageType(highestType)}.png`}
            alt={`${currentType.name} 結果圖片`}
            width={800}
            height={450}
            style={{ objectFit: 'contain' }}
            priority
            quality={100}
            onError={fillGrayOnError}
          />
        </div>

        {/* 推薦作品區域 */}
        <div className={styles.recommended_works}>
          <h3 className={styles.recommended_title}>跟你很像的作品...</h3>
          {isLoading ? (
            <div className={styles.loading_container}>
              <div className={styles.loading_spinner}></div>
              <p>載入推薦作品中...</p>
            </div>
          ) : (
            <div className={styles.works_grid}>
              {recommendedWorks.map((work, index) => {
                // 移除檔案的副檔名，並將底線替換為空格
                const workName = work.replace(/\.jpe?g$/i, ''); // 檔名即姓名，移除副檔名

                // 使用原始檔案名稱構建圖片路徑
                const imagePath = `/sorted/${currentType.folder}/${work}`;

                return (
                  <div key={`${work}-${index}`} className={styles.work_item}>
                    <div className={styles.work_image_container}>
                      <Image
                        src={imagePath}
                        alt={`${currentType.name} 跟你很像的作品 ${workName}`}
                        fill
                        style={{ objectFit: 'cover' }}
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        priority={index < 3}
                        quality={100}
                        onError={fillGrayOnError}
                      />
                    </div>
                    <div className={styles.work_info}>
                      <p className={styles.work_name}>
                        {workName}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        <ArrowButtonLeft onClick={() => router.push('/test')} >
          重新測驗
        </ArrowButtonLeft>
      </div>
    </div>
  );
};