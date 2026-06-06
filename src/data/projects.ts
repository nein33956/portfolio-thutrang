export type Submission = {
  fileName: string;
  submittedAt: string;
  status: string;
  fileUrl: string;
};

export type Project = {
  id: number;
  slug: string;
  task: string;
  title: string;
  short: string;
  icon: string;
  gradient: string;
  objective: string;
  steps: string[];
  tools: string[];
  lmsUrl: string;
  submission: Submission | null;
  requirementImg?: string;
  proofImgs?: string[];
  viewUrl?: string;
  aiNote: string;
  lesson: string;
};

export const SITE = {
  fullName: "Hà Thu Trang",
  major: "Ngành Y Khoa",
  school: "ĐH Y Dược - Đại học Quốc gia Hà Nội",
  year: "2026",
  email: "",
  hobbies: "Nấu ăn, ca hát, chạy bộ",
};

export const projects: Project[] = [
  {
    id: 1,
    slug: "bai-1-quan-ly-tep-thu-muc",
    task: "Nhiệm vụ 1",
    title: "Máy tính & thiết bị ngoại vi",
    short: "Thao tác thành thạo với tệp tin và thư mục trên hệ điều hành Windows.",
    icon: "HardDrive",
    gradient: "from-cyan-400 to-blue-600",
    objective:
      "Rèn luyện kỹ năng tạo, đổi tên, sao chép, di chuyển và xóa tệp tin & thư mục một cách thành thạo.",
    steps: [
      "Mở File Explorer (Windows + E), truy cập ổ D:.",
      "Tạo thư mục mới đặt tên ThucHanh_HoTen.",
      "Tạo tệp GhiChu.txt, đổi tên thành GhiChuQuanTrong.txt.",
      "Tạo thư mục con TaiLieu bên trong.",
      "Sao chép & di chuyển tệp vào TaiLieu.",
      "Xóa tệp vào Thùng rác, xóa vĩnh viễn bằng Shift + Delete.",
      "Khôi phục tệp từ Thùng rác.",
    ],
    tools: ["Windows", "File Explorer"],
    lmsUrl: "",
    submission: {
      fileName: "ha-thu-trang---22100164.pdf",
      submittedAt: "15/03/2026",
      status: "Đã nộp",
      fileUrl: "https://cdnlms.vnu.edu.vn/dhqg.file.api/uploads/lms/document/22100164/20260315/tmphy82wz_ha-thu-trang---22100164.pdf",
    },
    requirementImg: "/img/bai1-yeucau.jpg",
    proofImgs: ["/img/bai1-mc1.jpg"],
    aiNote:
      "Bài tập thực hành thao tác trực tiếp trên Windows, không sử dụng AI. Toàn bộ ảnh minh hoạ do chính tôi chụp màn hình.",
    lesson:
      "Thành thạo quản lý tệp/thư mục là nền tảng để tổ chức tài liệu học tập y khoa một cách khoa học, tránh thất lạc và làm việc hiệu quả.",
  },
  {
    id: 2,
    slug: "bai-2-tim-kiem-danh-gia-thong-tin",
    task: "Nhiệm vụ 2",
    title: "Khai thác dữ liệu & thông tin",
    short: "Tìm kiếm và đánh giá thông tin học thuật từ các nguồn đáng tin cậy.",
    icon: "Search",
    gradient: "from-emerald-400 to-teal-600",
    objective:
      "Phát triển kỹ năng tìm kiếm và thẩm định thông tin học thuật từ CSDL khoa học.",
    steps: [
      "Chọn chủ đề liên quan đến ngành Y Khoa.",
      "Tìm kiếm từ nhiều nguồn: Google Scholar, thư viện trường, tạp chí chuyên ngành.",
      "Thu thập ít nhất 10 tài liệu (gồm ≥5 bài báo khoa học).",
      "Đánh giá độ tin cậy theo tiêu chí: tác giả, cơ quan xuất bản, phương pháp, trích dẫn.",
      "Tạo bảng tổng hợp & xếp hạng độ tin cậy.",
      "Viết báo cáo 3-4 trang theo định dạng Harvard.",
    ],
    tools: ["Google Scholar", "NotebookLM", "ChatGPT"],
    lmsUrl: "",
    submission: {
      fileName: "baitap2_hathutrang.docx",
      submittedAt: "06/06/2026",
      status: "Đã nộp",
      fileUrl: "https://cdnlms.vnu.edu.vn/dhqg.file.api/uploads/lms/document/22100164/20260606/tmp1ohiy0_baitap2_hathutrang.docx",
    },
    requirementImg: "/img/bai2-yeucau.jpg",
    proofImgs: ["/img/bai2-mc1.jpg"],
    aiNote:
      "Tài liệu tham khảo trích dẫn theo chuẩn Harvard. Việc đánh giá và xếp hạng độ tin cậy do tôi tự thực hiện dựa trên tiêu chí học thuật.",
    lesson:
      "Kỹ năng thẩm định nguồn giúp tôi chọn lọc thông tin y khoa chính xác — đặc biệt quan trọng khi học và hành nghề trong ngành Y.",
  },
  {
    id: 3,
    slug: "bai-3-viet-prompt-hieu-qua",
    task: "Nhiệm vụ 3",
    title: "Tổng quan về trí tuệ nhân tạo",
    short: "Viết Prompt hiệu quả — so sánh kết quả trước & sau khi tối ưu.",
    icon: "Sparkles",
    gradient: "from-violet-400 to-fuchsia-600",
    objective:
      "Phát triển kỹ năng viết prompt hiệu quả để khai thác tối đa khả năng của AI trong học tập.",
    steps: [
      "Chọn 3 tác vụ học tập: tóm tắt tài liệu, giải thích khái niệm, tạo câu hỏi ôn tập.",
      "Viết 3 phiên bản prompt/tác vụ: cơ bản → cải tiến → nâng cao (role prompting, CoT).",
      "Thử nghiệm với ChatGPT và so sánh kết quả.",
      "Phân tích nguyên nhân prompt hiệu quả hơn.",
      "Tổng hợp nguyên tắc viết prompt tốt.",
      "Viết báo cáo 3-4 trang kèm bảng so sánh và ảnh màn hình.",
    ],
    tools: ["ChatGPT", "Gemini", "Prompt Engineering"],
    lmsUrl: "",
    submission: {
      fileName: "baitap3_hathutrang.docx",
      submittedAt: "06/06/2026",
      status: "Đã nộp",
      fileUrl: "https://cdnlms.vnu.edu.vn/dhqg.file.api/uploads/lms/document/22100164/20260606/tmpb8xecr_baitap3_hathutrang.docx",
    },
    requirementImg: "/img/bai3-yeucau.jpg",
    proofImgs: ["/img/bai3-mc1.jpg"],
    aiNote:
      "Bài sử dụng AI (ChatGPT, Gemini) để thử nghiệm prompt. Toàn bộ prompt, kết quả AI và phần phân tích được trình bày minh bạch trong báo cáo.",
    lesson:
      "Viết prompt tốt giúp tôi biến AI thành trợ lý học tập đắc lực — tóm tắt tài liệu y khoa, giải thích khái niệm phức tạp và ôn tập hiệu quả hơn.",
  },
  {
    id: 4,
    slug: "bai-4-hop-tac-truc-tuyen",
    task: "Nhiệm vụ 4",
    title: "Giao tiếp & hợp tác số",
    short: "Hợp tác trực tuyến: làm việc nhóm, chia sẻ tài liệu thời gian thực.",
    icon: "Users",
    gradient: "from-orange-400 to-rose-600",
    objective:
      "Thành thạo công cụ hợp tác số và thể hiện năng lực cá nhân trong dự án nhóm.",
    steps: [
      "Sử dụng ≥3 công cụ: quản lý dự án, soạn thảo cộng tác, lưu trữ & giao tiếp nhóm.",
      "Thực hiện nhiệm vụ cá nhân 1 tuần: quản lý việc, đóng góp tài liệu, thảo luận.",
      "Ghi minh chứng: ảnh màn hình thể hiện rõ tên tài khoản và phần đóng góp.",
      "Viết báo cáo cá nhân 4-5 trang: tác vụ, hiệu quả công cụ, thách thức & giải pháp.",
    ],
    tools: ["Google Docs", "Google Drive", "Trello"],
    lmsUrl: "",
    submission: {
      fileName: "baitap4_hathutrang.docx",
      submittedAt: "06/06/2026",
      status: "Đã nộp",
      fileUrl: "https://cdnlms.vnu.edu.vn/dhqg.file.api/uploads/lms/document/22100164/20260606/tmptrmhsg_baitap4_hathutrang.docx",
    },
    requirementImg: "/img/bai4-yeucau.jpg",
    proofImgs: ["/img/bai4-mc1.jpg"],
    aiNote:
      "Báo cáo phản ánh trải nghiệm hợp tác thực tế; minh chứng thể hiện rõ tài khoản và đóng góp cá nhân của tôi.",
    lesson:
      "Kỹ năng hợp tác số giúp tôi phối hợp nhóm hiệu quả — rất cần thiết trong môi trường y tế đòi hỏi làm việc đa ngành và chia sẻ thông tin chính xác.",
  },
  {
    id: 5,
    slug: "bai-5-sang-tao-noi-dung-so",
    task: "Nhiệm vụ 5",
    title: "Sáng tạo nội dung số với AI",
    short: "Tạo nội dung số bằng công cụ AI — sản phẩm sáng tạo cá nhân.",
    icon: "Wand2",
    gradient: "from-pink-400 to-purple-600",
    objective:
      "Thành thạo các công cụ AI tạo sinh để hỗ trợ sáng tạo nội dung số có chất lượng.",
    steps: [
      "Chọn dự án sáng tạo: bài thuyết trình, infographic hoặc video ngắn.",
      "Sử dụng ≥3 công cụ AI: tạo văn bản, tạo hình ảnh, hỗ trợ thiết kế.",
      "Ghi lại quá trình: prompt, kết quả AI, cách chỉnh sửa và tích hợp.",
      "Hoàn thiện bằng cách kết hợp đầu ra AI với đóng góp sáng tạo cá nhân.",
      "Phân tích vai trò AI: điểm mạnh, hạn chế và vấn đề đạo đức.",
      "Nộp báo cáo 4-5 trang kèm sản phẩm và ảnh quá trình.",
    ],
    tools: ["ChatGPT", "Canva AI", "Gemini"],
    lmsUrl: "",
    submission: {
      fileName: "baitap5_hathutrang.docx",
      submittedAt: "06/06/2026",
      status: "Đã nộp",
      fileUrl: "https://cdnlms.vnu.edu.vn/dhqg.file.api/uploads/lms/document/22100164/20260606/tmpyyh5qr_baitap5_hathutrang.docx",
    },
    requirementImg: "/img/bai5-yeucau.jpg",
    proofImgs: ["/img/bai5-mc1.jpg"],
    aiNote:
      "Bài sử dụng nhiều công cụ AI tạo sinh. Toàn bộ prompt, đầu ra AI và phần đóng góp cá nhân được ghi lại; bài có phân tích riêng về đạo đức khi dùng AI.",
    lesson:
      "Tôi học được cách phối hợp AI với tư duy sáng tạo để tạo nội dung số chất lượng — hữu ích cho truyền thông sức khoẻ và giáo dục y khoa.",
  },
  {
    id: 6,
    slug: "bai-6-ai-co-trach-nhiem",
    task: "Nhiệm vụ 6",
    title: "An toàn & liêm chính học thuật",
    short: "Sử dụng AI có trách nhiệm, đạo đức số & liêm chính học thuật.",
    icon: "ShieldCheck",
    gradient: "from-teal-400 to-cyan-700",
    objective:
      "Phát triển kỹ năng sử dụng AI có trách nhiệm và đạo đức trong học tập.",
    steps: [
      "Nghiên cứu chính sách trường về sử dụng AI trong học tập & nghiên cứu.",
      "Thực hiện nhiệm vụ học tập với AI: ghi prompt, đầu ra, cách tích hợp và trích dẫn minh bạch.",
      "Phân tích đạo đức: ranh giới hợp lý vs gian lận, quyền sở hữu trí tuệ, tác động học tập.",
      "Xây dựng bộ nguyên tắc cá nhân (5-7 nguyên tắc) dùng AI có trách nhiệm.",
      "Tạo infographic minh hoạ 'Sử dụng AI có trách nhiệm trong học thuật'.",
      "Nộp báo cáo 4-5 trang: phân tích chính sách, quá trình AI, đạo đức, nguyên tắc và infographic.",
    ],
    tools: ["ChatGPT", "Canva (infographic)", "Trích dẫn học thuật"],
    lmsUrl: "",
    submission: {
      fileName: "baitap6_hathutrang.docx",
      submittedAt: "06/06/2026",
      status: "Đã nộp",
      fileUrl: "https://cdnlms.vnu.edu.vn/dhqg.file.api/uploads/lms/document/22100164/20260606/tmpv7uhcl_baitap6_hathutrang.docx",
    },
    requirementImg: "/img/bai6-yeucau.jpg",
    proofImgs: ["/img/bai6-mc1.jpg"],
    aiNote:
      "Bài trực tiếp về dùng AI có trách nhiệm: mọi prompt và đầu ra AI được ghi lại và trích dẫn minh bạch. Bài có bộ nguyên tắc cá nhân và phân tích ranh giới gian lận học thuật.",
    lesson:
      "Hiểu ranh giới đạo đức khi dùng AI giúp tôi vừa tận dụng công nghệ vừa giữ liêm chính — đặc biệt quan trọng trong ngành Y, nơi độ chính xác và bảo mật dữ liệu là tối quan trọng.",
  },
];
