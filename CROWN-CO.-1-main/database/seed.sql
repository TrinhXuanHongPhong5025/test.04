USE crown_co;

INSERT INTO categories (name, description) VALUES
('Túi xách', 'Túi xách cao cấp'),
('Đồng hồ', 'Đồng hồ Thụy Sĩ'),
('Giày dép', 'Giày dép sang trọng'),
('Nước hoa', 'Nước hoa quý hiếm'),
('Trang sức', 'Trang sức kim cương'),
('Phụ kiện', 'Phụ kiện thời trang');

INSERT INTO products (name, description, price, image_url, colors, weights, category_id) VALUES
('Túi xách cao cấp', 'Da thật nhập khẩu, chế tác thủ công, thiết kế độc quyền.', 1500000000.00, 'https://mediaelly.sgp1.digitaloceanspaces.com/uploads/2021/03/31225451/tong-quan-thuong-hieu-tui-xach-gucci.12.jpg', 'Đen|Nâu|Trắng', '0.8kg|1.0kg|1.2kg', 1),
('Đồng hồ Thụy Sĩ', 'Chế tác chuẩn mực; tinh tế đến từng chi tiết.', 9900000000.00, 'https://thegioiso247.vn/wp-content/uploads/2023/06/z4159530161456_801bf60c14de9cae800c890739911223.jpg', 'Bạc|Vàng|Rose Gold', '120g|150g|180g', 2),
('Giày Ý sang trọng', 'Hoàn thiện thủ công, form ôm vừa vặn, sang trọng.', 800200000.00, 'https://64.media.tumblr.com/cad1a5e10fcf63a553841471f5e9b187/a9d5bcee9c65103b-53/s640x960/fc0b416d1edde9bd13a0a31c8b1d953ec7d567aa.jpg', 'Đen|Nâu|Xanh Navy', '700g|800g|900g', 3),
('Nước hoa quý hiếm', 'Hương độc bản, lưu hương lâu, ghi dấu ấn riêng.', 2300000000.00, 'https://drlacir.vn/wp-content/uploads/2021/01/nuoc-hoa-nu-cao-cap-2.jpg', 'Classic|Deluxe', '80g|100g|120g', 4),
('Nhẫn kim cương', 'Độ tinh khiết cao, mài giũa hoàn hảo.', 12000000000.00, 'https://www.lamoredesign.com/cdn/shop/products/ovalchampagnediamondringrosegoldhaloengagementringlamoredesignjewelry-9.jpg?v=1651861134&width=2800', NULL, NULL, 5),
('Vòng cổ ngọc trai', 'Biểu tượng của sự tinh tế và quý phái.', 1800000000.00, 'https://down-vn.img.susercontent.com/file/cn-11134207-7r98o-lq05uv9wm0qd4e', NULL, NULL, 5),
('Khuyên tai kim cương', 'Thiết kế tao nhã, giới hạn số lượng.', 4560000000.00, 'https://lili.vn/wp-content/uploads/2021/12/Bong-tai-bac-nu-hinh-that-no-dinh-da-CZ-LILI_698154_1.jpg', NULL, NULL, 5),
('Kính râm thương hiệu', 'Phong cách và bảo vệ mắt tối ưu.', 45200000.00, 'https://down-vn.img.susercontent.com/file/d4145c72cb4610ae861f21aaf8ab55df', NULL, NULL, 6),
('Vali du lịch', 'Chịu lực, thiết kế sang trọng cho hành trình xa xỉ.', 690300000.00, 'https://product.hstatic.net/200000661969/product/valy-cao-cap-nhat-samsonite-carbon-2-luxury-mau-do-n7jc4_5e6dd70ece154e599d9d1482d0dc63e5.jpg', NULL, NULL, 6),
('Áo vest Ý', 'Form chuẩn, vải cao cấp nhập khẩu.', 786800000.00, 'https://juanstailor.com.vn/uploaded/news/quy-trinh-cat-may-vest-nam-italia-tai-juan-stailor.jpg', NULL, NULL, 6),
('Ví da nam', 'Thiết kế tối giản, chất liệu bền bỉ.', 180500000.00, 'https://www.zstyle.vn/hoanghung/29/images/V%C3%AD%20da%20c%C3%A0%20s%E1%BA%A5u%20nam.png', NULL, NULL, 6),
('Ví da nữ', 'Quý phái, sang trọng và đầy quyến rũ.', 3300000000.00, 'https://lury.net.vn/uploads/diem-danh-mau-vi-nu-cam-tay-hang-hieu-moi-nhat-2017-2.jpg', NULL, NULL, 6),
('Giày cao gót', 'Thanh lịch, tôn dáng cho những dịp đặc biệt.', 420900000.00, 'https://www.zstyle.vn/hoanghung/30/images/top-6-thuong-hieu-giay-cao-got-xa-xi-nhat-the-gioi5.jpg', NULL, NULL, 3),
('Trang sức vàng', 'Thiết kế tinh xảo, vật phẩm lưu giữ giá trị.', 2200000000.00, 'https://lh3.googleusercontent.com/proxy/ZXGhpDL4QLKbZCuFccYPy82dEcofieQ2gHU7P4vvD1Ol-I9d-hI84oRFsAuvfO76VIddJrS6XSa1bbTn--Zk14HIgUEm45TkycpkdQxreADw2aQuHB9k8eOoYlG9d3m6brN0xPcHimtqX5cPd2qEgPA5uGFNabL5cmVKwA', NULL, NULL, 5);
