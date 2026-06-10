import React from 'react';

function About({ hidden }) {
  return (
    <article id="about" className="section" data-page="about" tabIndex="-1" hidden={hidden}>
      <section className="about">
        <div className="about-media">
          <img src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Luxury store" />
        </div>
        <div className="about-text">
          <h3>Về CROWN-CO</h3>
          <p>
            CROWN-CO là điểm đến dành cho những người yêu thích sự sang trọng và đẳng cấp. 
            Chúng tôi tuyển chọn những sản phẩm xa xỉ nhất từ các thương hiệu nổi tiếng trên thế giới, 
            từ túi xách, đồng hồ đến trang sức và phụ kiện thời trang.
          </p>
          <p>
            Với niềm đam mê và kinh nghiệm trong ngành thời trang cao cấp, 
            CROWN-CO cam kết mang đến cho khách hàng những sản phẩm chất lượng nhất 
            và dịch vụ khách hàng hoàn hảo.
          </p>
        </div>
      </section>
    </article>
  );
}

export default About;
