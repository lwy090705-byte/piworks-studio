import type { LegalDict } from "./types";

const vi: LegalDict = {
  code: "vi",
  label: "Tiếng Việt",
  navPrivacy: "Chính sách quyền riêng tư",
  navTerms: "Điều khoản dịch vụ",
  back: "Về trang chủ",
  opTitle: "Thông tin doanh nghiệp",
  opCompany: "Công ty",
  opCeo: "Người đại diện",
  opBiz: "Mã số đăng ký",
  opContact: "Liên hệ",
  opOfficer: "Người phụ trách dữ liệu",
  companyValue: "The More Co., Ltd. (주식회사 더모아)",
  ceoValue: "Lee Woo Yeol",
  opContactValue: "Biểu mẫu 24 giờ hoặc lwy2016@naver.com",
  privacy: {
    eyebrow: "LEGAL · PRIVACY",
    title: "Chính sách quyền riêng tư",
    lead: "{brand} chỉ thu thập thông tin cần thiết cho một yêu cầu làm ứng dụng và xóa ngay khi buổi tư vấn kết thúc.",
    updated: "Có hiệu lực từ ngày 13 tháng 12 năm 2026",
    sections: [
      {
        h: "1. Phạm vi",
        p: [
          "Chính sách này giải thích cách {brand} (piworks-studio.vercel.app, «Dịch vụ»), do The More Co., Ltd. («Công ty») vận hành, xử lý thông tin bạn gửi qua biểu mẫu tư vấn trực tuyến 24 giờ.",
          "Chúng tôi tuân thủ pháp luật về quyền riêng tư và chỉ thu thập những gì cần cho tư vấn. Nếu chính sách thay đổi, chúng tôi đăng nội dung và ngày có hiệu lực trên trang này.",
        ],
      },
      {
        h: "2. Thông tin thu thập",
        p: ["Khi gửi yêu cầu, chúng tôi nhận:"],
        ul: [
          "Bắt buộc — tên của bạn hoặc tên doanh nghiệp",
          "Bắt buộc — email hoặc số điện thoại",
          "Bắt buộc — mô tả ứng dụng bạn muốn làm",
          "Bắt buộc — gói dịch vụ bạn quan tâm",
          "Tùy chọn — bạn có muốn gọi điện không (chỉ khi bạn đánh dấu)",
          "Tự động — ngôn ngữ và chế độ hiển thị",
        ],
        p2: [
          "Địa chỉ IP và thông tin trình duyệt có thể xuất hiện trong nhật ký của nhà cung cấp lưu trữ một thời gian ngắn. Chúng tôi chỉ dùng để vận hành Dịch vụ và ngăn lạm dụng.",
        ],
      },
      {
        h: "3. Mục đích sử dụng",
        p: [
          "Chúng tôi dùng thông tin để trả lời báo giá và tư vấn, thông báo tiến độ và lưu lịch sử yêu cầu.",
          "Không dùng cho quảng cáo hay tiếp thị và không dùng lại cho mục đích khác.",
        ],
      },
      {
        h: "4. Thời gian lưu và xóa",
        p: [
          "Chúng tôi xóa thông tin ngay khi buổi tư vấn kết thúc hoặc khi bạn yêu cầu. Dù dự án kéo dài, thông tin được xóa ngay khi không còn cần.",
          "Yêu cầu được lưu riêng tư (private) trên Vercel Blob, dữ liệu truyền đi được mã hóa HTTPS. Khi xóa, tệp đã lưu sẽ bị xóa.",
        ],
      },
      {
        h: "5. Chia sẻ với bên thứ ba",
        p: [
          "Chúng tôi không cung cấp hay bán thông tin cá nhân cho bên thứ ba. Ngoại lệ duy nhất là yêu cầu hợp pháp của cơ quan chức năng theo luật.",
        ],
      },
      {
        h: "6. Bên xử lý và chuyển dữ liệu ra nước ngoài",
        p: ["Chúng tôi thuê nhà cung cấp dưới đây xử lý thông tin cho Dịch vụ."],
        ul: [
          "Vercel Inc. — lưu trữ web và lưu yêu cầu / quốc gia: Hoa Kỳ / dữ liệu: nội dung yêu cầu / cách thức: truyền HTTPS / thời gian: như trên",
        ],
        p2: ["Nếu nhà cung cấp thay đổi, chúng tôi thông báo trong chính sách này."],
      },
      {
        h: "7. Quyền của bạn",
        p: [
          "Bạn có thể yêu cầu xem, sửa, xóa thông tin cá nhân hoặc dừng xử lý bất cứ lúc nào.",
          "Gửi yêu cầu qua biểu mẫu hoặc email bên dưới; chúng tôi xác minh và xử lý ngay.",
        ],
      },
      {
        h: "8. Cookie và lưu trữ trình duyệt",
        p: [
          "Chúng tôi không dùng cookie quảng cáo hay theo dõi. Chỉ ngôn ngữ bạn chọn được lưu trong bộ nhớ trình duyệt (localStorage) và không gửi lên máy chủ.",
        ],
      },
      {
        h: "9. Đăng nhập và thanh toán Pi",
        piOnly: true,
        p: [
          "Nếu đăng nhập bằng Pi trên Pi Browser, chúng tôi chỉ thấy tên người dùng Pi. Chúng tôi không bao giờ yêu cầu hay lưu cụm mật khẩu ví (24 từ) hoặc khóa riêng.",
          "Thanh toán chỉnh sửa thêm do Pi Network xử lý. Chúng tôi không nhận số thẻ hay bí mật ví.",
        ],
      },
      {
        h: "10. An toàn và trẻ em",
        p: [
          "Chúng tôi bảo vệ thông tin bằng mã hóa HTTPS toàn trình, lưu yêu cầu riêng tư, quyền quản trị tối thiểu và thời gian lưu tối thiểu.",
          "Dịch vụ không dành cho trẻ em. Chúng tôi không thu thập thông tin của trẻ dưới 14 tuổi khi chưa có sự đồng ý của người giám hộ và xóa ngay khi biết.",
        ],
      },
    ],
  },
  terms: {
    eyebrow: "LEGAL · TERMS",
    title: "Điều khoản dịch vụ",
    lead: "{brand} biến ý tưởng thành website, web app và ứng dụng trên Play Store. Dưới đây là cách làm việc, chi phí và ai sở hữu kết quả.",
    updated: "Có hiệu lực từ ngày 13 tháng 12 năm 2026",
    sections: [
      {
        h: "1. Mục đích và định nghĩa",
        p: [
          "Điều khoản này quy định việc sử dụng {brand} («Dịch vụ») do The More Co., Ltd. («Công ty») vận hành, cùng quyền và nghĩa vụ của Công ty và khách hàng.",
          "«Khách hàng» là người hỏi hoặc đặt làm ứng dụng qua Dịch vụ. «Sản phẩm bàn giao» là ứng dụng, màn hình, mã và cấu hình do Công ty tạo và bàn giao.",
        ],
      },
      {
        h: "2. Nội dung dịch vụ",
        p: ["Chúng tôi hỗ trợ những việc sau."],
        ul: [
          "Làm website một trang, landing page hoặc web app làm riêng",
          "Chuyển website thành ứng dụng điện thoại và phát hành trên Google Play",
          "Làm ứng dụng gồm lên kế hoạch, thiết kế, lập trình và 12 ngôn ngữ",
        ],
        ulPi: [
          "Gắn đăng nhập và thanh toán Pi vào website hoặc ứng dụng có sẵn",
          "Chuyển website thành ứng dụng điện thoại và phát hành trên Google Play",
          "Làm ứng dụng gồm lên kế hoạch, thiết kế, lập trình và 12 ngôn ngữ",
          "Hỗ trợ đăng ký ứng dụng Pi và gửi lên cửa hàng",
        ],
        p2: ["Tư vấn và báo giá miễn phí."],
      },
      {
        h: "3. Tư vấn và hợp đồng",
        p: [
          "Bạn gửi yêu cầu qua biểu mẫu 24 giờ hoặc email, chúng tôi xem xét và gửi báo giá cùng lịch trình.",
          "Hợp đồng hình thành khi bạn đồng ý báo giá, lịch trình và thanh toán đợt đầu. Chúng tôi cho xem thiết kế màn hình trước khi bắt đầu.",
        ],
      },
      {
        h: "4. Giá và thanh toán",
        p: [
          "Giá gói bắt đầu từ Khởi đầu ₩30,000~, Sáng tạo ₩99,000~, Gói trọn bộ ₩250,000~. Trên website thường, bạn thanh toán bằng KRW hoặc USD, số tiền cuối cùng và lịch trình được xác nhận khi tư vấn.",
        ],
        pPi: [
          "Giá gói là mức cơ sở của Khởi đầu, Sáng tạo và Gói trọn bộ được quy đổi theo tỷ giá π trực tiếp và chỉ hiển thị bằng π.",
          "Trong ứng dụng Pi chỉ thanh toán bằng Pi. Số tiền cuối cùng và lịch trình được xác nhận khi tư vấn, và số π thay đổi theo tỷ giá.",
        ],
      },
      {
        h: "5. Hai lần chỉnh sửa cơ bản và chỉnh sửa thêm",
        p: [
          "Mọi gói gồm 2 lần chỉnh sửa cơ bản. Chỉnh sửa cơ bản là đổi chữ, màu, bố cục hoặc sửa lỗi trong phạm vi đã thống nhất.",
          "Sau đó, thêm chức năng hoặc đổi màn hình được tính theo từng lần. Một lần chỉnh sửa thêm là ₩10,000.",
        ],
        pPi: [
          "Mọi gói gồm 2 lần chỉnh sửa cơ bản. Chỉnh sửa cơ bản là đổi chữ, màu, bố cục hoặc sửa lỗi trong phạm vi đã thống nhất.",
          "Sau đó, thêm chức năng hoặc đổi màn hình được tính theo từng lần bằng π, quy đổi từ mức cơ sở theo tỷ giá trực tiếp.",
        ],
      },
      {
        h: "6. Sự hợp tác của bạn",
        p: [
          "Bạn cung cấp tài liệu, quyền truy cập tài khoản và phản hồi đúng hạn. Nếu phản hồi chậm, lịch trình lùi tương ứng.",
        ],
      },
      {
        h: "7. Quyền sở hữu ứng dụng và tài khoản",
        p: [
          "Website, tên miền và tài khoản Google Play thuộc về bạn. Chúng tôi đăng ký bằng tài khoản của bạn và trao quyền quản trị cho bạn.",
          "Bạn được tự do dùng mã chúng tôi viết để vận hành sản phẩm. Thư viện mã nguồn mở giữ giấy phép riêng.",
        ],
      },
      {
        h: "8. Studio độc lập và xét duyệt nền tảng",
        p: [
          "Công ty là studio độc lập, không phải đối tác chính thức của nền tảng nào. Google Play và các tên khác là nhãn hiệu của chủ sở hữu tương ứng và chúng tôi không tuyên bố liên kết.",
          "Việc xét duyệt cửa hàng do nền tảng quyết định. Chúng tôi không bảo đảm được duyệt hay thứ hạng.",
        ],
        pPi: [
          "Công ty là studio độc lập, không phải đối tác chính thức của Pi Network. Pi và Google Play là nhãn hiệu của chủ sở hữu tương ứng và chúng tôi không tuyên bố liên kết.",
          "Việc đăng ký ứng dụng Pi và xét duyệt cửa hàng do nền tảng quyết định. Chúng tôi không bảo đảm được duyệt hay thứ hạng.",
        ],
      },
      {
        h: "9. Lịch trình, hủy và hoàn tiền",
        p: [
          "Thời gian là Khởi đầu trong ngày–1 ngày, Sáng tạo 2–4 ngày, Gói trọn bộ 3–5 ngày (không gồm duyệt cửa hàng). Thay đổi chính sách nền tảng, chậm xét duyệt hoặc thay đổi yêu cầu có thể kéo dài, và chúng tôi báo trước.",
          "Bạn có thể yêu cầu dừng bất cứ lúc nào. Hủy và hoàn tiền theo pháp luật áp dụng và điều kiện thông báo khi gửi yêu cầu; phần đã làm được quyết toán.",
        ],
      },
      {
        h: "10. Trách nhiệm và luật áp dụng",
        p: [
          "Trừ khi cố ý hoặc sơ suất nghiêm trọng, Công ty không chịu trách nhiệm cho thiệt hại gián tiếp hay lợi nhuận mất đi do dùng sản phẩm. Điều khoản này không giảm quyền theo luật.",
          "Điều khoản theo pháp luật Hàn Quốc. Tranh chấp được giải quyết bằng thương lượng thiện chí; thay đổi điều khoản được đăng kèm ngày trên trang này. Liên hệ qua biểu mẫu hoặc email bên dưới.",
        ],
      },
    ],
  },
};

export default vi;
