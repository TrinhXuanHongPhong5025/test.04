class ChatService {
  reply(message) {
    const t = message.toLowerCase();
    if (t.includes('giá') || t.includes('bao nhiêu') || t.includes('price') || t.includes('cost')) {
      return 'Giá đã hiển thị dưới từng sản phẩm. Bạn muốn hỏi sản phẩm nào?';
    }
    if (t.includes('ship') || t.includes('giao hàng')) {
      return 'Chúng tôi hỗ trợ giao hàng toàn quốc với nhiều hình thức linh hoạt như VNExpress, Giao hàng tiết kiệm, Giao hàng nhanh...';
    }
    if (t.includes('giảm giá') || t.includes('khuyến mãi') || t.includes('sale') || t.includes('discount')) {
      return 'Một số sản phẩm có ưu đãi theo thời điểm. Hãy cho tôi biết sản phẩm bạn quan tâm.';
    }
    if (t.includes('xin chào') || t.includes('chào') || t.includes('hello') || t.includes('hi')) {
      return 'Xin chào, tôi là trợ lý CROWN. Tôi có thể hỗ trợ gì cho bạn?';
    }
    if (t.includes('liên hệ') || t.includes('contact') || t.includes('hotline')) {
      return 'Kết nối với chúng tôi tại:\n- SĐT/Zalo: 1900 1004\n- Gmail: CROWNshop9999@gmail.com\n- Facebook: https://www.facebook.com/CROWNshop/';
    }
    if (t.includes('chất lượng') || t.includes('quality')) {
      return 'Tất cả sản phẩm tại CROWN Shop đều được chế tác từ nguyên liệu cao cấp bậc nhất thế giới, gia công thủ công tinh xảo bởi các nghệ nhân hàng đầu.';
    }
    return 'Xin vui lòng đợi bên tư vấn để có thể nhận được mức giá ưu đãi nhất, chúng tôi sẽ cố gắng liên lạc lại với bạn sớm nhất có thể...';
  }
}

module.exports = new ChatService();
