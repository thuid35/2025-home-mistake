import styles from '@/styles/test/test-readme.module.css';
import Image from 'next/image';
import Link from 'next/link';

export default function TestReadmePage() {
  return (
    <main className={styles.container}>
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
      <h1 className={styles.title}>免責聲明與注意事項</h1>

      <section className={styles.section}>
        <h2 className={styles.section_title}>一、網站使用須知</h2>
        <p className={styles.section_content}>
          本網站（東海大學工設系35屆 期中展 特設活動網站）所提供之所有資訊僅供參考用途，使用者在使用本網站前，應詳閱本免責聲明條款。
          繼續使用本網站即表示您同意本聲明之所有內容。如您不同意以下說明之內容，請立即停止使用本網站。
        </p>
      </section>

      <section className={styles.section}>
        <h2 className={styles.section_title}>二、關於本測驗結果</h2>
        <p className={styles.section_content}>
          1. 此測驗僅供娛樂用途，其結果僅能反映使用者在有限選項中，對於自身性格的草略描述。<br/>
          2. 並且此測驗之結果為創作方訂定，不代表使用者之性格。<br/>
          3. 測驗結果不保證絕對準確，亦不保證其完整性、正確性與時效性。
        </p>
      </section>

      <section className={styles.section}>
        <h2 className={styles.section_title}>三、隱私權與資料處理</h2>
        <p className={styles.section_content}>
          當您透過瀏覽器、應用程式或其他用戶端使用本網站時，伺服器會自動記錄特定的技術性資訊。這些伺服器紀錄可能包含您的網頁要求、網際網路通訊協定位址、瀏覽器類型、瀏覽器語言、送出要求的日期和時間等資訊。此伺服器紀錄僅作為伺服器管理的參考，本網站不會利用此伺服器紀錄對「個別」瀏覽者進行分析。
        </p>
      </section>

      <section className={styles.section}>
        <h2 className={styles.section_title}>四、第三方連結</h2>
        <p className={styles.section_content}>
          本網站可能包含連結至第三方網站或應用程式，該等網站之內容及隱私政策與本網站無關。
          我們不對第三方網站或應用程式的內容負責，使用者應自行評估風險。
        </p>
      </section>

      <section className={styles.section}>
        <h2 className={styles.section_title}>五、著作權聲明</h2>
        <p className={styles.section_content}>
          本網站所有內容皆為本站作者以及協助擁有著作權。
          程式部分未經授權都可以擅自複製、修改、散佈或用於商業用途。我沒差，反正都寫很爛，你應該也不會想用。
        </p>
      </section>

      <section className={styles.section}>
        <h2 className={styles.section_title}>六、其他注意事項</h2>
        <p className={styles.section_content}>
          本網站保留隨時修改本免責聲明與使用條款的權利，修改後不另行通知。
          建議您定期查看本頁面以獲得最新資訊。
        </p>
      </section>

      <p className={styles.updated}>
        最後更新日期 - 2025/05/15<br/>
        🙌 特別感謝: 測驗內容協助: <a href='https://www.instagram.com/onionnnnn__/' target='_blank' rel='noopener noreferrer' draggable='false'><span className={styles.specialthank_name}>楊璦年</span></a>、檔案協助: <a href='https://www.instagram.com/bubble__gummmmm/' target='_blank' rel='noopener noreferrer' draggable='false'><span className={styles.specialthank_name}>李勛楷</span></a>、設計協助: <a href='https://www.instagram.com/annnnnn__nnn/' target='_blank' rel='noopener noreferrer' draggable='false'><span className={styles.specialthank_name}>吳廷恩</span></a><br/>
        🪄 網站架設＆介面設計 By <a href='https://www.instagram.com/eric.wang.16/' target='_blank' rel='noopener noreferrer' draggable='false'><span className={styles.specialthank_name}>Eric</span></a> 。使用 <span className={styles.specialthank_name}>React/Next.js</span> + ❤️ 製作
      </p>
    </main>
  )
};