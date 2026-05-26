import type { Post, PostStats } from '../types';

export const mockPosts: Post[] = [
  {
    id: 'post_1',
    authorId: 'USR001',
    authorName: 'Nguyễn Minh Tuấn',
    authorAvatar: null,
    authorRole: 'Sinh viên - VKU',
    authorEmail: 'minhtuan@vku.udn.vn',
    authorPhone: '0901234567',
    authorUserRole: 'sinh_vien',
    type: 'Article',
    content: `Trong ngành công nghiệp phần mềm năm 2026, các kỹ năng cần thiết cho một lập trình viên Fresher đã thay đổi đáng kể so với những năm trước. Dưới đây là những kỹ năng tôi đã tích lũy được trong quá trình học tập và thực tập tại các công ty.

Đầu tiên, lập trình viên Fresher cần nắm vững ít nhất một ngôn ngữ lập trình phổ biến như Python, JavaScript hoặc TypeScript. Không chỉ biết cú pháp cơ bản mà còn phải hiểu sâu về cấu trúc dữ liệu và giải thuật.

Tiếp theo, kỹ năng làm việc với Git và quản lý mã nguồn là bắt buộc. Mọi công ty hiện đại đều sử dụng Git để quản lý version control, và việc biết cách branch, merge, resolve conflict là điều cần thiết.

Ngoài ra, kiến thức về CI/CD pipeline cũng rất quan trọng. Việc hiểu cách tự động hóa quy trình build, test và deploy sẽ giúp bạn trở thành một ứng viên hấp dẫn hơn trong mắt nhà tuyển dụng.

Cuối cùng, kỹ năng giao tiếp và làm việc nhóm không thể thiếu. Trong môi trường Agile/Scrum, developer cần biết cách trình bày ý tưởng, viết document và phối hợp với các thành viên khác trong team.`,
    images: ['https://picsum.photos/seed/post1/800/400'],
    skillTags: ['Software Engineer', 'Fresher', 'Programming', 'Career'],
    likeCount: 342,
    commentCount: 18,
    isLiked: false,
    isBookmarked: false,
    isReported: false,
    isHidden: false,
    createdAt: '2026-05-20T14:30:00',
    comments: [
      {
        id: 'cmt_1_1',
        authorName: 'Trần Văn An',
        authorAvatar: null,
        content: 'Bài viết rất hữu ích cho những bạn mới ra trường như mình. Cảm ơn bạn!',
        createdAt: '2026-05-20T15:00:00',
        likeCount: 12,
        isLiked: false,
      },
      {
        id: 'cmt_1_2',
        authorName: 'Lê Thị Bình',
        authorAvatar: null,
        content: 'Mình nghĩ nên thêm phần về soft skills nữa, nó cũng quan trọng không kém.',
        createdAt: '2026-05-20T16:30:00',
        likeCount: 8,
        isLiked: true,
      },
      {
        id: 'cmt_1_3',
        authorName: 'Hoàng Minh Cường',
        authorAvatar: null,
        content: 'Kiến thức rất cập nhật, phù hợp với thị trường 2026. Đáng đọc!',
        createdAt: '2026-05-21T08:15:00',
        likeCount: 5,
        isLiked: false,
      },
    ],
  },
  {
    id: 'post_2',
    authorId: 'USR002',
    authorName: 'Trần Thị Mai Anh',
    authorAvatar: null,
    authorRole: 'Nhà tuyển dụng - ABC Corp',
    authorEmail: 'tuyendung@abccorp.vn',
    authorPhone: '0912345678',
    authorUserRole: 'nha_tuyen_dung',
    type: 'Job',
    content: `Công ty ABC tuyển dụng Junior Android Developer cho dự án ứng dụng thương mại điện tử mới.

Mô tả công việc:
- Phát triển và bảo trì ứng dụng Android bằng Kotlin
- Làm việc với đội ngũ UX/UI để triển khai các thiết kế
- Tối ưu hiệu suất ứng dụng và xử lý bug
- Tham gia code review và các buổi sprint planning

Yêu cầu:
- Tốt nghiệp Cao đẳng/Đại học chuyên ngành CNTT
- Có kinh nghiệm với Android (Kotlin hoặc Java)
- Hiểu biết về REST API, JSON
- Kỹ năng giải quyết vấn đề tốt

Quyền lợi:
- Lương: 12-18 triệu VNĐ/tháng
- Thưởng dự án
- BHXH, BHYT đầy đủ
- Lịch làm việc linh hoạt (Hybrid)

Ứng tuyển ngay hôm nay!`,
    images: [],
    skillTags: ['Android', 'Kotlin', 'Java', 'Mobile Development'],
    likeCount: 156,
    commentCount: 12,
    isLiked: true,
    isBookmarked: true,
    isReported: false,
    isHidden: false,
    createdAt: '2026-05-18T09:00:00',
    comments: [
      {
        id: 'cmt_2_1',
        authorName: 'Phạm Đức Minh',
        authorAvatar: null,
        content: 'Mình ứng tuyển rồi, mong sớm nhận phản hồi từ công ty!',
        createdAt: '2026-05-18T10:30:00',
        likeCount: 3,
        isLiked: false,
      },
      {
        id: 'cmt_2_2',
        authorName: 'Nguyễn Thu Hà',
        authorAvatar: null,
        content: 'Công ty có hỗ trợ học phí chứng chỉ không ạ?',
        createdAt: '2026-05-18T11:45:00',
        likeCount: 2,
        isLiked: false,
      },
    ],
  },
  {
    id: 'post_3',
    authorId: 'USR003',
    authorName: 'Lê Hoàng Nam',
    authorAvatar: null,
    authorRole: 'Senior Developer - TechHub',
    authorEmail: 'hoangnam@techhub.vn',
    authorPhone: '0923456789',
    authorUserRole: 'sinh_vien',
    type: 'Tips',
    content: `5 thư viện Jetpack Compose mà mình sử dụng thường xuyên trong các dự án Android năm 2026:

1. **Accompanist** - Bộ thư viện mở rộng cho Compose với nhiều tính năng hữu ích như system UI controller, permissions, swipe to refresh.

2. **Coil** - Thư viện load ảnh hiệu suất cao, hỗ trợ tốt với Compose. Đặc biệt tốt cho lazy image loading trong danh sách dài.

3. **Kotlin Coroutines Flow** - Dù không phải thư viện bên thứ 3, nhưng việc nắm vững Flow với Compose state collection là chìa khóa.

4. **Navigation Compose** - Điều hướng trong ứng dụng Compose không thể thiếu thư viện này. Hỗ trợ deep linking và type-safe arguments.

5. **Hilt** - Dependency Injection cho Android. Kết hợp hoàn hảo với Compose qua @Inject và @HiltViewModel.

Bonus: **DataStore Preferences** thay thế tốt cho SharedPreferences trong thời đại Compose.`,
    images: ['https://picsum.photos/seed/post3/800/400', 'https://picsum.photos/seed/post3b/800/400'],
    skillTags: ['Android', 'Jetpack Compose', 'Kotlin', 'Mobile Dev'],
    likeCount: 489,
    commentCount: 20,
    isLiked: true,
    isBookmarked: true,
    isReported: false,
    isHidden: false,
    createdAt: '2026-05-15T11:00:00',
    comments: [
      {
        id: 'cmt_3_1',
        authorName: 'Võ Thị Lan',
        authorAvatar: null,
        content: 'Mình mới học Compose, bài viết này giúp mình định hướng được nhiều thứ.',
        createdAt: '2026-05-15T12:00:00',
        likeCount: 15,
        isLiked: false,
      },
      {
        id: 'cmt_3_2',
        authorName: 'Đặng Quốc Bảo',
        authorAvatar: null,
        content: 'Coil quả thật rất nhanh, mình đã chuyển từ Glide sang và thấy ấn tượng.',
        createdAt: '2026-05-15T13:30:00',
        likeCount: 9,
        isLiked: true,
      },
      {
        id: 'cmt_3_3',
        authorName: 'Bùi Minh Đức',
        authorAvatar: null,
        content: 'Có thể share thêm về cách setup Hilt với Compose không?',
        createdAt: '2026-05-15T14:00:00',
        likeCount: 7,
        isLiked: false,
      },
      {
        id: 'cmt_3_4',
        authorName: 'Lê Hoàng Nam',
        authorAvatar: null,
        content: '@Bùi Minh Đức Mình sẽ viết một bài riêng về chủ đề này!',
        createdAt: '2026-05-15T15:00:00',
        likeCount: 11,
        isLiked: false,
      },
    ],
  },
  {
    id: 'post_4',
    authorId: 'USR004',
    authorName: 'Phạm Quỳnh Chi',
    authorAvatar: null,
    authorRole: 'Software Engineer - Google',
    authorEmail: 'quynhchi@gmail.com',
    authorPhone: '0934567890',
    authorUserRole: 'sinh_vien',
    type: 'Story',
    content: `Hành trình 4 năm từ một sinh viên VKU đến Software Engineer tại Google - chia sẻ của mình.

**Năm 1 - Khởi đầu**
Khi bạn bè đang chơi game, mình dành 4-6 tiếng mỗi ngày để học lập trình. Bắt đầu với C++ cơ bản, sau đó chuyển sang Python và Java. Mình tham gia các club lập trình ở trường và bắt đầu contribute vào các dự án open source nhỏ.

**Năm 2 - Xây dựng nền tảng**
Mình tập trung vào Data Structures & Algorithms, giải leetcode mỗi ngày. Đồng thời, học web development và deploy dự án cá nhân đầu tiên. Nhận được internship tại một startup local.

**Năm 3 - Thực tập và trải nghiệm**
Internship tại một công ty product. Học được cách làm việc trong môi trường Agile, viết clean code, code review. Đây là bước ngoặt quan trọng giúp mình hiểu về software engineering thực tế.

**Năm 4 - Chuẩn bị cho Google**
Mỗi ngày 2-3 tiếng luyện algorithm. Tham gia các coding competition. Viết resume, mock interview với bạn bè. Và cuối cùng, passed!`,
    images: ['https://picsum.photos/seed/post4/800/500', 'https://picsum.photos/seed/post4b/800/500'],
    skillTags: ['Career Story', 'Google', 'Software Engineer', 'Success Story'],
    likeCount: 1245,
    commentCount: 45,
    isLiked: false,
    isBookmarked: true,
    isReported: false,
    isHidden: false,
    createdAt: '2026-05-10T08:00:00',
    comments: [
      {
        id: 'cmt_4_1',
        authorName: 'Nguyễn Văn A',
        authorAvatar: null,
        content: 'Thần tượng quá! Mình cũng đang cố gắng để có cơ hội như bạn.',
        createdAt: '2026-05-10T09:00:00',
        likeCount: 25,
        isLiked: false,
      },
      {
        id: 'cmt_4_2',
        authorName: 'Trần Thị Minh',
        authorAvatar: null,
        content: 'Bạn có thể chia sẻ tài liệu luyện leetcode không?',
        createdAt: '2026-05-10T10:00:00',
        likeCount: 18,
        isLiked: false,
      },
    ],
  },
  {
    id: 'post_5',
    authorId: 'USR005',
    authorName: 'Hoàng Đình Phong',
    authorAvatar: null,
    authorRole: 'Mobile Tech Lead',
    authorEmail: 'phonghd@mobiledev.vn',
    authorPhone: '0945678901',
    authorUserRole: 'sinh_vien',
    type: 'Article',
    content: `Flutter đang thống trị thị trường cross-platform năm 2026 với những lý do chính đáng.

**Hiệu suất gần native**
Với rendering engine Skia và widget system tự xây dựng, Flutter đạt được hiệu suất gần như native. Việc compile sang ARM code đảm bảo 60fps smooth trên mọi thiết bị.

**Ecosystem phát triển mạnh**
Dart Package Registry có hơn 30,000 packages, đủ cho mọi nhu cầu từ state management (Riverpod, Bloc) đến backend integration (dio, firebase). Community rất active với nhiều conference và workshop.

**Hot Reload - Game changer**
Tính năng hot reload cho phép developer thấy thay đổi code gần như ngay lập tức, tăng productivity đáng kể. Đặc biệt hữu ích khi design UI.

**Một codebase, mọi nền tảng**
iOS, Android, Web, Desktop từ cùng một codebase. Tiết kiệm 40-50% effort so với phát triển native riêng cho từng nền tảng.

**Cộng đồng doanh nghiệp lớn**
Google, Alibaba, Toyota, BMW đều sử dụng Flutter trong production. Điều này chứng minh độ tin cậy của framework cho enterprise applications.`,
    images: ['https://picsum.photos/seed/post5/800/400'],
    skillTags: ['Flutter', 'Cross-platform', 'Mobile Development', 'Dart'],
    likeCount: 523,
    commentCount: 15,
    isLiked: false,
    isBookmarked: false,
    isReported: false,
    isHidden: false,
    createdAt: '2026-05-08T16:00:00',
    comments: [
      {
        id: 'cmt_5_1',
        authorName: 'Vũ Thị Mai',
        authorAvatar: null,
        content: 'Mình đang học Flutter, bài viết giúp mình hiểu rõ hơn về thế mạnh của nó.',
        createdAt: '2026-05-08T17:00:00',
        likeCount: 10,
        isLiked: false,
      },
    ],
  },
  {
    id: 'post_6',
    authorId: 'USR006',
    authorName: 'Vũ Thị Lan',
    authorAvatar: null,
    authorRole: 'HR - XYZ Company',
    authorEmail: 'hr@xyzcompany.vn',
    authorPhone: '0956789012',
    authorUserRole: 'nha_tuyen_dung',
    type: 'Job',
    content: `Công ty XYZ tuyển Intern React Native cho dự án phát triển ứng dụng di động.

Chúng tôi đang tìm kiếm các bạn sinh viên năm 3-4 hoặc mới tốt nghiệp có đam mê với mobile development.

Yêu cầu:
- Sinh viên CNTT hoặc related fields
- Kiến thức cơ bản về JavaScript/TypeScript
- Hiểu biết về React là lợi thế
- Tinh thần học hỏi, chăm chỉ, không ngại khó

Bạn sẽ được:
- Mentoring từ senior developers
- Làm việc trên dự án thực tế
- Cơ hội trở thành nhân viên chính thức sau internship
- Thanh toán: 5-7 triệu VNĐ/tháng

Địa điểm: Quận 7, TP.HCM (Hybrid)
Thời gian: 6 tháng internship

Gửi CV về hr@xyzcompany.vn với subject: "React Native Intern - [Họ và tên]"`,
    images: [],
    skillTags: ['React Native', 'Internship', 'Mobile Dev', 'JavaScript'],
    likeCount: 89,
    commentCount: 8,
    isLiked: false,
    isBookmarked: false,
    isReported: false,
    isHidden: false,
    createdAt: '2026-05-12T10:00:00',
    comments: [
      {
        id: 'cmt_6_1',
        authorName: 'Đỗ Minh Tuấn',
        authorAvatar: null,
        content: 'Mình ứng tuyển rồi, rất hy vọng có kết quả tốt!',
        createdAt: '2026-05-12T11:30:00',
        likeCount: 2,
        isLiked: false,
      },
    ],
  },
  {
    id: 'post_7',
    authorId: 'USR007',
    authorName: 'Đặng Minh Tuệ',
    authorAvatar: null,
    authorRole: 'Software Architect',
    authorEmail: 'minhtue.architect@gmail.com',
    authorPhone: '0967890123',
    authorUserRole: 'sinh_vien',
    type: 'Tips',
    content: `Clean Architecture cho người mới bắt đầu - Hướng dẫn thực tế với ví dụ code.

Clean Architecture là pattern giúp tách biệt rõ ràng các concerns trong ứng dụng, giúp code dễ test, maintain và scale.

**Cấu trúc thư mục cơ bản:**

\`\`\`
lib/
├── core/
│   ├── error/
│   └── utils/
├── features/
│   └── user/
│       ├── data/
│       │   ├── datasources/
│       │   └── repositories/
│       ├── domain/
│       │   ├── entities/
│       │   ├── repositories/
│       │   └── usecases/
│       └── presentation/
│           ├── bloc/
│           ├── pages/
│           └── widgets/
\`\`\`

**Quy tắc quan trọng:**

1. Dependencies chỉ đi từ ngoài vào trong (presentation -> domain -> data)
2. Domain layer không phụ thuộc framework nào
3. Use Cases chỉ chứa business logic, không chứa UI code
4. Repositories là abstract, implementation ở data layer

**Lợi ích:**
- Dễ unit test vì business logic isolated
- Các layer có thể phát triển độc lập
- Hoán đổi implementation dễ dàng (ví dụ: local DB -> remote API)
- Code dễ đọc và maintain lâu dài`,
    images: [],
    skillTags: ['Clean Architecture', 'Software Design', 'Architecture', 'Best Practices'],
    likeCount: 678,
    commentCount: 22,
    isLiked: true,
    isBookmarked: true,
    isReported: false,
    isHidden: false,
    createdAt: '2026-05-05T13:00:00',
    comments: [
      {
        id: 'cmt_7_1',
        authorName: 'Lê Quang Đức',
        authorAvatar: null,
        content: 'Bài viết rất chi tiết và dễ hiểu. Mình đã apply vào project của mình rồi!',
        createdAt: '2026-05-05T14:00:00',
        likeCount: 20,
        isLiked: false,
      },
      {
        id: 'cmt_7_2',
        authorName: 'Trần Hồng Phúc',
        authorAvatar: null,
        content: 'Có ví dụ về dependency injection không ạ?',
        createdAt: '2026-05-05T15:30:00',
        likeCount: 8,
        isLiked: false,
      },
    ],
  },
  {
    id: 'post_8',
    authorId: 'USR008',
    authorName: 'Bùi Thị Hương Giang',
    authorAvatar: null,
    authorRole: 'Ex-FAANG Engineer',
    authorEmail: 'huonggiang.faang@gmail.com',
    authorPhone: '0978901234',
    authorUserRole: 'sinh_vien',
    type: 'Story',
    content: `Kinh nghiệm phỏng vấn tại FAANG - Những điều không ai nói với bạn.

Sau 3 năm làm việc tại một công ty FAANG, mình chia sẻ những điều thực sự quan trọng trong quá trình phỏng vấn.

**1. Leetcode không phải tất cả**
Dù algorithm là bước đầu tiên, nhưng phần lớn ứng viên fail ở behavioral interview. Chuẩn bị STAR method cho các câu hỏi về projects, conflicts, failures.

**2. System Design thường bị đánh giá thấp**
Nhiều bạn tập trung 100% vào algorithm nhưng lại bỏ qua system design. Trong khi đó, phần này quyết định level của bạn (mid vs senior).

**3. Mock interviews là quan trọng nhất**
Đừng bao giờ đi phỏng vấn thật khi chưa mock ít nhất 5-10 lần. Tìm partner trên pramp.com hoặc interviewing.io.

**4. Networking có thể mở door**
50% position được fill qua referral. Một referral tốt có thể giúp resume của bạn được nhìn thấy.

**5. Đừng quên wellness**
Interview process rất draining. Take care của sức khỏe tâm thần, ngủ đủ giấc, exercise đều đặn.

Chúc các bạn may mắn!`,
    images: ['https://picsum.photos/seed/post8/800/400'],
    skillTags: ['FAANG', 'Interview', 'Career', 'FAANG Interview'],
    likeCount: 1893,
    commentCount: 52,
    isLiked: false,
    isBookmarked: true,
    isReported: false,
    isHidden: false,
    createdAt: '2026-05-01T09:00:00',
    comments: [
      {
        id: 'cmt_8_1',
        authorName: 'Nguyễn Đình Long',
        authorAvatar: null,
        content: 'Bài viết quý giá quá! Mình đang chuẩn bị apply vào FAANG, rất cần những tips này.',
        createdAt: '2026-05-01T10:00:00',
        likeCount: 45,
        isLiked: false,
      },
      {
        id: 'cmt_8_2',
        authorName: 'Phạm Thị Thu',
        authorAvatar: null,
        content: 'Bạn ơi, mock interview partner có recommended không?',
        createdAt: '2026-05-01T11:00:00',
        likeCount: 12,
        isLiked: false,
      },
    ],
  },
  {
    id: 'post_9',
    authorId: 'USR009',
    authorName: 'Ngô Đức Trung',
    authorAvatar: null,
    authorRole: 'AI Research Engineer',
    authorEmail: 'ductrung.ai@gmail.com',
    authorPhone: '0989012345',
    authorUserRole: 'sinh_vien',
    type: 'Article',
    content: `AI trong phát triển phần mềm 2026 - Công cụ nào developer cần biết?

Năm 2026, AI không còn là buzzword mà đã trở thành công cụ thiết yếu trong workflow của mọi developer.

**AI Coding Assistants:**
- **Cursor AI** - IDE với AI tích hợp, hiểu context codebase
- **GitHub Copilot** - Code completion thông minh, hỗ trợ multi-language
- **Claude API** - Phân tích code, review, refactoring suggestions

**Automated Testing:**
AI giúp generate test cases từ code, detect edge cases mà human QA có thể bỏ sót. Tools như Diffblue tự động tạo unit tests với coverage cao.

**Code Review Automation:**
Phát hiện security vulnerabilities, performance issues, code smells trước khi human review. SonarQube AI analysis là một ví dụ tiêu biểu.

**Documentation:**
Tự động generate và cập nhật documentation từ code changes. Tech writing không còn là bottleneck.

**Tuy nhiên, cần lưu ý:**
AI là công cụ hỗ trợ, không thay thế critical thinking. Developer vẫn cần hiểu logic đằng sau code, kiểm tra AI suggestions, và maintain quality standards.

Sử dụng AI đúng cách = productivity tăng 40-50%, nhưng lạm dụng = technical debt tăng.`,
    images: ['https://picsum.photos/seed/post9/800/400', 'https://picsum.photos/seed/post9b/800/400'],
    skillTags: ['AI', 'Developer Tools', 'Productivity', 'Future of Coding'],
    likeCount: 756,
    commentCount: 28,
    isLiked: true,
    isBookmarked: false,
    isReported: false,
    isHidden: false,
    createdAt: '2026-04-28T15:00:00',
    comments: [
      {
        id: 'cmt_9_1',
        authorName: 'Trần Anh Tuấn',
        authorAvatar: null,
        content: 'Mình dùng Cursor hàng ngày, productivity tăng thấy rõ!',
        createdAt: '2026-04-28T16:00:00',
        likeCount: 18,
        isLiked: false,
      },
    ],
  },
  {
    id: 'post_10',
    authorId: 'USR010',
    authorName: 'Trần Quang Đức',
    authorAvatar: null,
    authorRole: 'DevOps Engineer',
    authorEmail: 'quangduc.devops@gmail.com',
    authorPhone: '0990123456',
    authorUserRole: 'sinh_vien',
    type: 'Tips',
    content: `Git workflow hiệu quả cho team - Best practices từ kinh nghiệm thực tế.

Sau nhiều năm làm việc với các team từ 5 đến 50 developers, đây là Git workflow mình recommend:

**1. Branching Strategy: Gitflow + trunk-based hybrid**
- \`main\` (hoặc \`master\`): production-ready, protected
- \`develop\`: integration branch cho features
- \`feature/ticket-123\`: feature branches ngắn (1-3 days max)
- \`hotfix/bug-456\`: emergency fixes

**2. Commit Message Convention:**
\`\`\`
feat: add user login functionality
fix: resolve null pointer in dashboard
docs: update API documentation
refactor: simplify auth middleware
test: add unit tests for user service
\`\`\`

**3. Code Review Checklist:**
- Code follows style guide?
- Tests added/updated?
- No sensitive data committed?
- Documentation updated?
- Performance implications considered?

**4. Merge Strategy:**
- Rebase feature branches trước merge để giữ history sạch
- Squash commits khi merge vào develop
- Never force push to protected branches

**5. Automation:**
- Pre-commit hooks: lint, format
- CI/CD: automated test, build, deploy
- Post-merge hooks: notify team

**6. Team Communication:**
- PR size < 400 lines là ideal
- PR description template với checklist
- Review response time < 24h

Implement workflow này đã giúp team mình giảm 60% merge conflicts!`,
    images: [],
    skillTags: ['Git', 'DevOps', 'Team Workflow', 'Best Practices'],
    likeCount: 412,
    commentCount: 16,
    isLiked: false,
    isBookmarked: false,
    isReported: false,
    isHidden: false,
    createdAt: '2026-04-25T11:30:00',
    comments: [
      {
        id: 'cmt_10_1',
        authorName: 'Lê Hoàng Minh',
        authorAvatar: null,
        content: 'Mình đang tìm cách cải thiện git workflow, bài viết này perfect!',
        createdAt: '2026-04-25T12:30:00',
        likeCount: 14,
        isLiked: false,
      },
      {
        id: 'cmt_10_2',
        authorName: 'Nguyễn Thu Hương',
        authorAvatar: null,
        content: 'Team mình nên adopt convention này. Cảm ơn bạn đã chia sẻ!',
        createdAt: '2026-04-25T13:00:00',
        likeCount: 9,
        isLiked: false,
      },
    ],
  },
];

export const postStatsData: PostStats = {
  totalPosts: mockPosts.length,
  activePosts: mockPosts.filter(p => !p.isReported).length,
  pendingPosts: mockPosts.filter(p => p.type === 'Job' && !p.isReported).length,
  reportedPosts: mockPosts.filter(p => p.isReported).length,
};
