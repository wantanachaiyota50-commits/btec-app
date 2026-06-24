export default function Home() {
  return (
    <div className="page-shell">
      <main className="home-page">
        <section className="hero-panel">
          <div className="hero-text">
            <p className="eyebrow">โปรไฟล์นักพัฒนาเว็บ</p>
            <h1>นางสาววรรณธนา ชัยโยธา</h1>
            <p>
              นักพัฒนาเว็บไซต์ที่มีพื้นฐานด้าน HTML, CSS, JavaScript และการออกแบบ UI/UX
              พร้อมสร้างเว็บไซต์ที่ตอบโจทย์ทั้งการใช้งานและประสบการณ์ผู้ใช้
            </p>
          </div>
          <div className="hero-actions">
            <a className="btn btn-primary" href="#profile">
              ดูประวัติ
            </a>
            <a className="btn btn-secondary" href="#skills">
              ความเชี่ยวชาญ
            </a>
          </div>
        </section>

        <section className="service-section" id="profile">
          <h2>ประวัติการศึกษา</h2>
          <div className="service-card">
            <h3>ประกาศนียบัตรวิชาชีพชั้นสูง (ปวส.)</h3>
            <p>
              ศึกษาด้านเทคโนโลยีสารสนเทศ มีพื้นฐานด้านการพัฒนาเว็บไซต์ การจัดการฐานข้อมูลและวิเคราะห์ระบบ
            </p>
          </div>
        </section>

        <section className="process-section" id="skills">
          <div className="process-heading">
            <h2>ความเชี่ยวชาญ</h2>
            <p>ทักษะในการพัฒนาเว็บที่เน้นความเป็นมิตรกับผู้ใช้และการทำงานร่วมกับระบบต่าง ๆ</p>
          </div>
          <ol className="process-list">
            <li>
              <span>1</span>
              <div>
                <strong>Front-end Development</strong>
                <p>HTML, CSS, JavaScript, React, Next.js และการออกแบบ UI/UX</p>
              </div>
            </li>
            <li>
              <span>2</span>
              <div>
                <strong>Responsive Design</strong>
                <p>ออกแบบเว็บไซต์ที่ใช้งานได้ดีทั้งบนมือถือ แท็บเล็ต และเดสก์ท็อป</p>
              </div>
            </li>
            <li>
              <span>3</span>
              <div>
                <strong>ระบบออนไลน์</strong>
                <p>สร้างเว็บไซต์สำหรับธุรกิจออนไลน์ พร้อมเชื่อมต่อ API และระบบชำระเงิน</p>
              </div>
            </li>
          </ol>
        </section>

        <section className="contact-card">
          <div>
            <h2>ติดต่อฉัน</h2>
            <p>พร้อมรับงานพัฒนาเว็บไซต์และออกแบบระบบออนไลน์เพื่อธุรกิจของคุณ</p>
          </div>
          <div className="contact-actions">
            <a className="btn btn-primary" href="mailto:wantana@example.com">
              ส่งอีเมลหาเรา
            </a>
          </div>
        </section>
      </main>
    </div>
  );
}
