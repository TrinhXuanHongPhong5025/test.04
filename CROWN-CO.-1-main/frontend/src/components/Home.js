import React, { useRef } from 'react';

function Home({ hidden, showPage }) {
  const nameRef = useRef(null);
  const emailRef = useRef(null);
  const msgRef = useRef(null);

  const handleQuickSend = (e) => {
    e.preventDefault();
    const name = nameRef.current.value.trim();
    const email = emailRef.current.value.trim();
    const msg = msgRef.current.value.trim();

    if (!name || !email || !msg) {
      alert('Vui lòng điền đầy đủ thông tin.');
      return;
    }

    alert('Cảm ơn ' + name + '! Chúng tôi đã nhận yêu cầu.');
    nameRef.current.value = '';
    emailRef.current.value = '';
    msgRef.current.value = '';
  };

  return (
    <article id="home" className="section" data-page="home" tabIndex="-1" hidden={hidden}>
      <section className="hero">
        <div className="container hero-inner">
          <div className="hero-left">
            <h2>Khẳng định đẳng cấp túi tiền của bạn</h2>
            <p className="content">CROWN-CO Shop tuyển chọn tinh hoa của thế giới xa xỉ: đồng hồ Thụy Sĩ, túi da thủ công,
              trang sức quý và những vật phẩm phong cách sống dành cho người sành sỏi. Mỗi món đồ là một câu chuyện,
              một thủ pháp chế tác, và là tuyên ngôn về phong cách.</p>
            <h2>Nơi KHÔNG dành cho người nghèo</h2>
            <div className="cta">
              <a className="btn" href="#products" onClick={(e) => { e.preventDefault(); showPage('products'); }} data-route="products">Khám phá bộ sưu tập</a>
              <a className="btn" href="#about" onClick={(e) => { e.preventDefault(); showPage('about'); }}
                style={{ background: 'transparent', color: 'var(--gold)', border: '1px solid rgba(255,215,0,0.12)' }}>Về chúng
                tôi</a>
              <a className="btn" href="#!" id="openAuth">Đăng nhập</a>
            </div>
          </div>

          <div style={{ minWidth: '320px', maxWidth: '420px', marginTop: '14px' }}>
            <div className="contact-box" aria-label="Contact">
              <strong style={{
                color: 'var(--gold)', fontFamily: "'Playfair Display', serif }}>Liên hệ nhanh</strong>
                  < p style={{ fontSize: '13px', color: 'var(--muted)', margin: '8px 0 12px' }}>Gửi yêu cầu hoặc đặt lịch tư vấn cá nhân
              hóa.</p>
            <label htmlFor="cname">Họ & Tên</label>
            <input id="cname" type="text" placeholder="Nguyễn Văn A" ref={nameRef} />
            <label htmlFor="cemail">Email</label>
            <input id="cemail" type="email" placeholder="email@domain.com" ref={emailRef} />
            <label htmlFor="cmsg">Tin nhắn</label>
            <textarea id="cmsg" placeholder="Cho chúng tôi biết nhu cầu của bạn" ref={msgRef}></textarea>
            <div className="contact-actions">
              <button className="btn" id="quickSend" onClick={handleQuickSend}>Gửi</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  
  );
}

export default Home;
