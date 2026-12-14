export type TopicKey = 'light' | 'sound' | 'heat';

export const ASSETS = {
  robotEner: '/src/assets/images/robot_ener_mascot_1797216072623.jpg',
  heroCity: '/src/assets/images/hero_energy_city_1797216070804.jpg',
  lightKingdom: '/src/assets/images/world_light_kingdom_1797216077839.jpg',
  soundCity: '/src/assets/images/world_sound_city_1797216073877.jpg',
  heatLab: '/src/assets/images/world_heat_lab_1797216077539.jpg',
};

export const PRAISE_MESSAGES = [
  'Tuyệt vời! Em thật thông minh!',
  'Chính xác! Em đã khám phá thêm một bí mật khoa học!',
  'Xuất sắc! Một ngôi sao dành cho em!',
  'Chúc mừng nhà khoa học nhí!',
];

export const ENCOURAGE_MESSAGES = [
  'Em hãy quan sát kỹ hơn nhé!',
  'Gần đúng rồi! Hãy thử lại nào!',
  'Robot ENER sẽ giúp em bằng một gợi ý nhỏ!',
  'Cố lên! Mỗi lần thử là một lần học thêm điều mới.',
];

export function getRandomPraise(seed?: number): string {
  const idx = seed !== undefined ? seed % PRAISE_MESSAGES.length : Math.floor(Math.random() * PRAISE_MESSAGES.length);
  return PRAISE_MESSAGES[idx];
}

export function getRandomEncourage(seed?: number): string {
  const idx = seed !== undefined ? seed % ENCOURAGE_MESSAGES.length : Math.floor(Math.random() * ENCOURAGE_MESSAGES.length);
  return ENCOURAGE_MESSAGES[idx];
}

export interface MindMapDetailSection {
  heading: string;
  points: string[];
}

export interface MindMapSubNode {
  id: string;
  branch: TopicKey;
  title: string;
  guidingQuestion: string;
  summary: string;
  detailSections: MindMapDetailSection[];
  examples: string[];
  quickRemember: string;
  narration: string;
  visualType:
    | 'light-source'
    | 'light-role'
    | 'light-path'
    | 'light-pass'
    | 'sound-vibrate'
    | 'sound-spread'
    | 'sound-life'
    | 'sound-role'
    | 'sound-instruments'
    | 'sound-noise'
    | 'heat-temp'
    | 'heat-transfer'
    | 'heat-conduct';
}

export interface MindMapSummarySpoke {
  title: string;
  leaves: string[];
}

export interface MindMapBranch {
  id: TopicKey;
  title: string;
  subtitle: string;
  keyTakeaways: string[];
  summaryMindMap: MindMapSummarySpoke[];
  nodes: MindMapSubNode[];
}

export const MIND_MAP_BRANCHES: MindMapBranch[] = [
  {
    id: 'light',
    title: 'ÁNH SÁNG',
    subtitle: 'Nguồn sáng, vai trò, sự truyền sáng và tạo bóng',
    keyTakeaways: [
      'Vật phát sáng tự tỏa ánh sáng (Mặt Trời, đèn đang bật, ngọn lửa...); vật được chiếu sáng chỉ nhìn thấy nhờ hắt lại ánh sáng (Mặt Trăng, sách vở, bàn ghế...).',
      'Ánh sáng cần thiết cho sự sống: giúp thực vật quang hợp xanh tốt; giúp động vật kiếm ăn, tránh kẻ thù; giúp con người nhìn rõ, học tập và tổng hợp vitamin D.',
      'Trong môi trường trong suốt và đồng tính, ánh sáng truyền đi theo đường thẳng; gặp vật cản sẽ tạo bóng phía sau.',
      'Tấm kính trong cho ánh sáng truyền qua; quyển sách, xoong nhôm, cánh cửa gỗ là vật cản ánh sáng.',
      'Đưa vật ra xa nguồn sáng (gần màn chiếu) thì bóng nhỏ lại; buổi sáng Mặt Trời ở phía Đông nên bóng đổ về phía Tây.',
    ],
    summaryMindMap: [
      {
        title: 'Nguồn sáng',
        leaves: ['Vật phát sáng: Mặt Trời, đèn bật, nến cháy', 'Vật được chiếu sáng: Mặt Trăng, sách, bàn'],
      },
      {
        title: 'Vai trò sự sống',
        leaves: ['Thực vật: Quang hợp xanh tốt', 'Động vật & Người: Nhìn rõ, kiếm ăn, Vitamin D'],
      },
      {
        title: 'Truyền thẳng & Bóng',
        leaves: ['Truyền đường thẳng · Vật cản tạo bóng', 'Xa đèn → Bóng nhỏ · Sáng: Bóng đổ phía Tây'],
      },
      {
        title: 'Truyền qua / Cản sáng',
        leaves: ['Cho truyền qua: Tấm kính trong', 'Cản sáng: Quyển sách, xoong nhôm, cửa gỗ'],
      },
    ],
    nodes: [
      {
        id: 'light-1',
        branch: 'light',
        title: 'Vật phát sáng và vật được chiếu sáng',
        guidingQuestion: 'Thế nào là vật phát sáng và vật được chiếu sáng? Lấy ví dụ minh họa.',
        summary:
          'Ta chỉ nhìn thấy một vật khi có ánh sáng từ vật đó truyền vào mắt. Các vật xung quanh được chia thành hai nhóm: vật tự phát sáng (nguồn sáng) và vật được chiếu sáng.',
        detailSections: [
          {
            heading: '1. Vật phát sáng (nguồn sáng) là gì?',
            points: [
              'Là những vật có khả năng tự phát ra ánh sáng từ chính bản thân nó.',
              'Có nguồn sáng tự nhiên (Mặt Trời, ngọn lửa, tia chớp, con đom đóm phát sáng ban đêm) và nguồn sáng nhân tạo do con người tạo ra (bóng đèn đang bật sáng, ngọn nến đang cháy, đèn pin đang bật).',
            ],
          },
          {
            heading: '2. Vật được chiếu sáng là gì?',
            points: [
              'Là những vật không tự phát ra ánh sáng; ta nhìn thấy chúng nhờ ánh sáng từ vật phát sáng chiếu tới rồi hắt lại vào mắt ta.',
              'Lưu ý dễ nhầm lẫn: Mặt Trăng không tự phát sáng mà được Mặt Trời chiếu sáng; bóng đèn khi tắt cũng chỉ là vật được chiếu sáng.',
            ],
          },
        ],
        examples: [
          'Vật phát sáng: Mặt Trời, ngọn nến đang cháy, bóng đèn điện đang bật, con đom đóm đang phát sáng.',
          'Vật được chiếu sáng: Mặt Trăng, quyển sách, bàn ghế, cây cối, chiếc gương, bảng đen lớp học.',
        ],
        quickRemember: 'Vật phát sáng tự tỏa ánh sáng; vật được chiếu sáng chỉ sáng lên khi có nguồn sáng chiếu vào.',
        narration:
          'Vật phát sáng là vật tự phát ra ánh sáng như Mặt Trời, ngọn nến đang cháy hay bóng đèn đang bật. Vật được chiếu sáng không tự phát ra ánh sáng mà phản chiếu ánh sáng từ vật khác, ví dụ như Mặt Trăng, quyển sách hay bàn ghế trong lớp học.',
        visualType: 'light-source',
      },
      {
        id: 'light-2',
        branch: 'light',
        title: 'Vai trò của ánh sáng đối với thực vật, con người và động vật',
        guidingQuestion: 'Ánh sáng có vai trò quan trọng như thế nào đối với thực vật, động vật và con người?',
        summary:
          'Không có ánh sáng Mặt Trời, Trái Đất sẽ chìm trong bóng tối và lạnh giá; sinh vật không thể tồn tại. Ánh sáng giữ vai trò thiết yếu đối với mọi sự sống.',
        detailSections: [
          {
            heading: '1. Vai trò đối với thực vật',
            points: [
              'Cây xanh cần ánh sáng để thực hiện quá trình quang hợp: tự tổng hợp chất dinh dưỡng nuôi cây và thải ra khí ô-xi.',
              'Giúp cây phát triển xanh tốt, ra hoa, kết quả. Thân và lá cây luôn có xu hướng mọc vươn về phía có ánh sáng.',
              'Nếu thiếu ánh sáng, cây sẽ còi cọc, lá vàng úa và dần héo chết.',
            ],
          },
          {
            heading: '2. Vai trò đối với động vật',
            points: [
              'Giúp động vật nhìn thấy xung quanh để di chuyển, tìm kiếm thức ăn, nước uống và phát hiện, tránh kẻ thù.',
              'Điều hòa tập tính sinh hoạt ngày và đêm: nhiều loài kiếm ăn ban ngày (chim, ong, bướm, gà...), một số loài thích nghi kiếm ăn ban đêm (cú mèo, dơi...).',
            ],
          },
          {
            heading: '3. Vai trò đối với con người & bảo vệ mắt',
            points: [
              'Giúp con người nhìn rõ mọi vật để học tập, vui chơi, lao động và đi lại an toàn.',
              'Ánh nắng dịu buổi sáng giúp cơ thể tổng hợp vitamin D, hỗ trợ xương và răng phát triển chắc khỏe.',
              'Bảo vệ mắt: Học tập nơi đủ ánh sáng, không nhìn trực tiếp vào Mặt Trời hay tia lửa hàn, hạn chế nhìn màn hình quá lâu.',
            ],
          },
        ],
        examples: [
          'Thực vật: Hoa hướng dương quay về phía Mặt Trời; cây đặt gần cửa sổ vươn cành ra ngoài đón nắng.',
          'Động vật: Chim chóc bay đi kiếm mồi khi bình minh; gà về chuồng khi trời tối.',
          'Con người: Bật đèn bàn đủ sáng khi học bài buổi tối; tắm nắng nhẹ buổi sáng sớm.',
        ],
        quickRemember: 'Cây cần ánh sáng để quang hợp; động vật và con người cần ánh sáng để nhìn rõ, sinh hoạt và khỏe mạnh.',
        narration:
          'Ánh sáng rất cần thiết cho sự sống. Với thực vật, ánh sáng giúp cây quang hợp, xanh tốt và tạo khí ô-xi. Với động vật, ánh sáng giúp tìm thức ăn, di chuyển và tránh kẻ thù. Với con người, ánh sáng giúp nhìn rõ để học tập, lao động và tổng hợp vitamin D cho xương chắc khỏe.',
        visualType: 'light-role',
      },
      {
        id: 'light-3',
        branch: 'light',
        title: 'Sự truyền ánh sáng và sự tạo bóng',
        guidingQuestion: 'Ánh sáng truyền đi theo đường nào? Vì sao xuất hiện bóng của vật và bóng thay đổi ra sao?',
        summary:
          'Hiểu rõ quy luật truyền thẳng của ánh sáng giúp chúng ta giải thích hiện tượng tạo bóng và điều chỉnh kích thước, hướng đổ của bóng trong thực tế.',
        detailSections: [
          {
            heading: '1. Đường truyền của ánh sáng',
            points: [
              'Trong môi trường trong suốt và đồng tính (như không khí sạch hoặc nước trong), ánh sáng luôn truyền đi theo đường thẳng.',
            ],
          },
          {
            heading: '2. Sự xuất hiện của bóng',
            points: [
              'Khi chiếu sáng vào một vật cản ánh sáng, phía sau vật xuất hiện một vùng tối không nhận được ánh sáng gọi là bóng của vật.',
              'Hình dạng của bóng tương tự hình dạng của vật cản ánh sáng.',
            ],
          },
          {
            heading: '3. Cách làm thay đổi kích thước và hướng của bóng',
            points: [
              'Thay đổi kích thước: Khi giữ cố định đèn và màn chiếu, đưa vật lại gần đèn thì bóng lớn hơn; đưa vật ra xa đèn (gần màn chiếu) thì bóng nhỏ lại.',
              'Thay đổi hướng bóng: Bóng luôn đổ về phía ngược lại với hướng chiếu sáng (buổi sáng Mặt Trời ở phía Đông → bóng đổ về phía Tây; buổi chiều Mặt Trời ở phía Tây → bóng đổ về phía Đông).',
            ],
          },
        ],
        examples: [
          'Tia nắng chiếu thành vệt thẳng qua khe cửa sổ hoặc tán lá cây.',
          'Kể chuyện rối bóng Rùa và Thỏ: muốn bóng nhỏ lại thì dịch con rối ra xa đèn, lại gần màn chiếu.',
          'Buổi sáng trời nắng, bóng của ngôi nhà và hàng cây đều đổ về phía Tây.',
        ],
        quickRemember: 'Ánh sáng truyền theo đường thẳng; vật càng xa đèn thì bóng càng nhỏ; bóng đổ ngược chiều nguồn sáng.',
        narration:
          'Trong môi trường trong suốt và đồng tính, ánh sáng luôn truyền theo đường thẳng. Khi vật cản ánh sáng sẽ tạo ra bóng ở phía sau. Đưa vật ra xa đèn, bóng sẽ nhỏ hơn. Buổi sáng Mặt Trời ở phía Đông nên bóng ngôi nhà đổ về phía Tây.',
        visualType: 'light-path',
      },
      {
        id: 'light-4',
        branch: 'light',
        title: 'Vật cho ánh sáng truyền qua và vật cản ánh sáng',
        guidingQuestion: 'Phân biệt vật cho ánh sáng truyền qua và vật cản ánh sáng như thế nào? Ứng dụng trong đời sống?',
        summary:
          'Mỗi vật liệu tương tác với ánh sáng theo cách khác nhau, từ đó con người chọn vật liệu phù hợp để làm cửa sổ, rèm che hay đồ dùng hằng ngày.',
        detailSections: [
          {
            heading: '1. Vật cho ánh sáng truyền qua',
            points: [
              'Vật trong suốt (tấm kính trong, nước sạch, túi ni-lông trong, cốc thủy tinh trong) cho hầu hết ánh sáng truyền qua nên ta nhìn rõ vật ở phía sau.',
              'Một số vật như kính mờ, giấy nến, vải mỏng chỉ cho một phần ánh sáng đi qua.',
            ],
          },
          {
            heading: '2. Vật cản ánh sáng',
            points: [
              'Là những vật không cho ánh sáng truyền qua, làm chặn đường đi của tia sáng và tạo ra bóng rõ nét ở phía sau.',
              'Thường làm bằng gỗ, kim loại (nhôm, sắt), bìa các-tông, sách vở dày, tường gạch.',
            ],
          },
          {
            heading: '3. Ứng dụng thực tế',
            points: [
              'Dùng kính trong làm cửa sổ, kính chắn gió, mắt kính cận để đón ánh sáng và nhìn rõ phía trước.',
              'Dùng gỗ, vải dày, tôn làm cánh cửa, rèm che, ô dù để che nắng và tạo bóng râm mát.',
            ],
          },
        ],
        examples: [
          'Vật cho ánh sáng truyền qua: Tấm kính trong, cốc thủy tinh không màu, màng bọc thực phẩm trong.',
          'Vật cản ánh sáng: Quyển sách, xoong nhôm, cánh cửa gỗ, tấm bảng, viên gạch.',
        ],
        quickRemember: 'Kính trong cho ánh sáng truyền qua; sách, xoong nhôm, cửa gỗ là các vật cản ánh sáng.',
        narration:
          'Tấm kính trong suốt cho hầu hết ánh sáng truyền qua nên được dùng làm cửa sổ đón nắng. Ngược lại, quyển sách, xoong nhôm và cánh cửa gỗ là vật cản ánh sáng, không cho ánh sáng đi qua và tạo ra bóng rõ nét.',
        visualType: 'light-pass',
      },
    ],
  },
  {
    id: 'sound',
    title: 'ÂM THANH',
    subtitle: 'Sự rung động, lan truyền, nhạc cụ và bảo vệ đôi tai',
    keyTakeaways: [
      'Mọi vật khi phát ra âm thanh đều rung động; khi vật ngừng rung thì âm thanh cũng ngừng phát ra.',
      'Âm thanh truyền được qua cả 3 môi trường: chất rắn, chất lỏng và chất khí; càng ra xa nguồn âm thì âm thanh càng yếu dần.',
      'Âm thanh có vai trò quan trọng giúp con người giao tiếp, học tập, thưởng thức âm nhạc và báo hiệu kịp thời.',
      'Nhạc cụ phát ra âm thanh nhờ làm rung các bộ phận bằng cách gõ/lắc (trống, chuông), gảy/kéo (đàn ghi-ta) hoặc thổi (sáo).',
      'Giảm ô nhiễm tiếng ồn và bảo vệ đôi tai bằng cách trồng cây xanh, lắp ống giảm thanh, dựng vách cách âm, không bấm còi gần trường học – bệnh viện và không nghe âm thanh quá to.',
    ],
    summaryMindMap: [
      {
        title: 'Đặc điểm phát âm',
        leaves: ['Mọi vật phát ra âm thanh đều rung động', 'Ngừng rung động → Âm thanh ngừng phát ra'],
      },
      {
        title: 'Sự lan truyền',
        leaves: ['Truyền qua chất rắn, chất lỏng, chất khí', 'Càng ra xa nguồn âm, âm thanh càng yếu'],
      },
      {
        title: 'Vai trò & Nhạc cụ',
        leaves: ['Giao tiếp, học tập, giải trí, báo hiệu', 'Gõ (trống) · Gảy (ghi-ta) · Thổi (sáo)'],
      },
      {
        title: 'Chống tiếng ồn',
        leaves: ['Trồng cây xanh, vách cách âm, ống giảm thanh', 'Cấm bấm còi gần trường học, bệnh viện'],
      },
    ],
    nodes: [
      {
        id: 'sound-1',
        branch: 'sound',
        title: 'Vật phát ra âm thanh',
        guidingQuestion: 'Vật phát ra âm thanh có chung đặc điểm gì? Khi nào âm thanh ngừng phát ra?',
        summary:
          'Âm thanh không tự nhiên xuất hiện mà luôn bắt nguồn từ sự rung động của một bộ phận nào đó trên vật phát âm.',
        detailSections: [
          {
            heading: '1. Đặc điểm chung của mọi vật phát ra âm thanh',
            points: [
              'Mọi vật khi phát ra âm thanh đều rung động.',
              'Vật rung động mạnh thì phát ra âm thanh to; vật rung động nhẹ thì phát ra âm thanh nhỏ.',
            ],
          },
          {
            heading: '2. Khi nào âm thanh ngừng lại?',
            points: [
              'Khi vật ngừng rung động (ví dụ đặt tay giữ chặt lên mặt trống đang kêu hoặc dây đàn đang rung) thì âm thanh cũng ngừng phát ra ngay lập tức.',
            ],
          },
        ],
        examples: [
          'Rắc vài hạt gạo lên mặt trống rồi gõ: các hạt gạo nảy lên chứng tỏ mặt trống đang rung động.',
          'Đặt nhẹ ngón tay lên cổ họng khi nói chuyện: cảm nhận dây thanh quản rung nhẹ.',
          'Gảy dây đàn ghi-ta hoặc bật thước kẻ nhựa kẹp ở mép bàn: thấy dây đàn, đầu thước rung liên tục.',
        ],
        quickRemember: 'Mọi vật phát ra âm thanh đều rung động; ngừng rung thì hết âm thanh.',
        narration:
          'Mọi vật khi phát ra âm thanh đều có chung một đặc điểm là chúng đều rung động. Khi ta gõ trống, mặt trống rung lên làm hạt gạo nảy lên; khi ta nói chuyện, dây thanh quản trong cổ họng rung động.',
        visualType: 'sound-vibrate',
      },
      {
        id: 'sound-2',
        branch: 'sound',
        title: 'Sự lan truyền âm thanh',
        guidingQuestion: 'Âm thanh có thể truyền qua những môi trường nào? Độ to của âm thanh thay đổi ra sao theo khoảng cách?',
        summary:
          'Nhờ sự lan truyền của sóng âm qua các môi trường xung quanh mà âm thanh từ nguồn phát truyền tới màng nhĩ giúp tai ta nghe thấy.',
        detailSections: [
          {
            heading: '1. Ba môi trường truyền âm',
            points: [
              'Chất khí: Truyền qua không khí giúp ta nghe tiếng nói, tiếng trống trường, tiếng chim hót.',
              'Chất lỏng: Truyền qua nước giúp cá nghe tiếng bước chân trên bờ hoặc người bơi dưới nước nghe được âm thanh.',
              'Chất rắn: Truyền rất tốt qua gỗ, tường, đường ray sắt, sợi dây căng (trò chơi điện thoại ống bơ).',
            ],
          },
          {
            heading: '2. Âm thanh thay đổi theo khoảng cách',
            points: [
              'Khi lan truyền ra càng xa nguồn phát âm, âm thanh nghe càng nhỏ và yếu dần đi.',
            ],
          },
        ],
        examples: [
          'Chất khí: Đứng trên sân trường nghe tiếng trống báo giờ ra chơi.',
          'Chất lỏng: Đặt đồng hồ bấm giờ bọc kín trong túi ni-lông thả xuống chậu nước vẫn nghe tiếng tích tắc.',
          'Chất rắn: Áp tai xuống mặt bàn gỗ, nghe rất rõ tiếng bạn gõ nhẹ ở đầu bàn bên kia.',
        ],
        quickRemember: 'Âm thanh truyền qua cả 3 môi trường: chất rắn, chất lỏng và chất khí; càng ra xa âm thanh càng yếu.',
        narration:
          'Âm thanh có thể lan truyền qua cả ba môi trường là chất khí như không khí, chất lỏng như nước và chất rắn như mặt bàn gỗ hay kim loại. Càng đứng xa nguồn phát âm, ta nghe âm thanh càng nhỏ dần.',
        visualType: 'sound-spread',
      },
      {
        id: 'sound-3',
        branch: 'sound',
        title: 'Âm thanh trong cuộc sống',
        guidingQuestion: 'Xung quanh ta có những loại âm thanh nào? Phân biệt âm thanh tự nhiên và âm thanh nhân tạo.',
        summary:
          'Cuộc sống hằng ngày vô cùng phong phú với hàng trăm âm thanh khác nhau, gồm âm thanh dễ chịu và cả những âm thanh gây khó chịu.',
        detailSections: [
          {
            heading: '1. Âm thanh tự nhiên',
            points: [
              'Phát ra từ các hiện tượng thiên nhiên và loài vật xung quanh chúng ta.',
              'Ví dụ: tiếng chim hót buổi sáng, tiếng gió thổi qua hàng cây, tiếng suối chảy, tiếng sóng biển, tiếng mưa rơi, tiếng sấm.',
            ],
          },
          {
            heading: '2. Âm thanh do con người tạo ra',
            points: [
              'Phát ra từ hoạt động sinh hoạt, học tập, lao động và giao thông của con người.',
              'Ví dụ: tiếng thầy cô giảng bài, tiếng cười nói, tiếng nhạc cụ, tiếng còi xe, tiếng máy công trường.',
            ],
          },
        ],
        examples: [
          'Âm thanh dễ chịu: Tiếng đàn du dương, tiếng chim hót, tiếng suối chảy róc rách.',
          'Âm thanh khó chịu: Tiếng còi xe inh ỏi giờ tan tầm, tiếng khoan cắt bê tông, tiếng quát tháo.',
        ],
        quickRemember: 'Thế giới âm thanh gồm âm thanh tự nhiên và âm thanh do con người tạo ra.',
        narration:
          'Xung quanh ta có hai nguồn âm thanh quen thuộc: âm thanh tự nhiên như tiếng chim hót, tiếng mưa rơi, tiếng sóng biển và âm thanh do con người tạo ra như tiếng giảng bài, tiếng hát, tiếng còi xe.',
        visualType: 'sound-life',
      },
      {
        id: 'sound-4',
        branch: 'sound',
        title: 'Vai trò của âm thanh trong cuộc sống',
        guidingQuestion: 'Âm thanh mang lại những lợi ích và vai trò quan trọng nào cho con người?',
        summary:
          'Âm thanh là cầu nối không thể thiếu giúp con người gắn kết, tiếp thu tri thức, thư giãn tinh thần và giữ an toàn mỗi ngày.',
        detailSections: [
          {
            heading: '1. Giao tiếp và trao đổi thông tin',
            points: [
              'Nhờ tiếng nói, con người trò chuyện, bày tỏ cảm xúc, chia sẻ suy nghĩ với gia đình, thầy cô và bạn bè.',
            ],
          },
          {
            heading: '2. Học tập và giải trí',
            points: [
              'Giúp học sinh nghe giảng bài, học ngoại ngữ, lắng nghe câu chuyện và thưởng thức những bản nhạc vui tươi, êm dịu.',
            ],
          },
          {
            heading: '3. Báo hiệu và cảnh báo an toàn',
            points: [
              'Tín hiệu âm thanh giúp nhận biết kịp thời các tình huống quan trọng: tiếng trống trường, chuông báo thức, còi xe cứu thương, chuông báo cháy.',
            ],
          },
        ],
        examples: [
          'Giao tiếp: Gọi điện thoại hỏi thăm ông bà, thảo luận nhóm trong lớp học.',
          'Báo hiệu: Nghe tiếng còi xe cứu thương để nhường đường; nghe tiếng trống báo giờ vào lớp.',
        ],
        quickRemember: 'Âm thanh giúp giao tiếp, học tập, giải trí bằng âm nhạc và báo hiệu an toàn.',
        narration:
          'Âm thanh có bốn vai trò lớn trong cuộc sống: giúp con người giao tiếp trò chuyện, hỗ trợ học tập, mang lại niềm vui qua âm nhạc và báo hiệu kịp thời như tiếng trống trường hay còi xe cứu thương.',
        visualType: 'sound-role',
      },
      {
        id: 'sound-5',
        branch: 'sound',
        title: 'Cách làm phát ra âm thanh ở một số nhạc cụ',
        guidingQuestion: 'Các nhóm nhạc cụ phổ biến phát ra âm thanh bằng những cách nào và bộ phận nào rung động?',
        summary:
          'Dù có hình dáng khác nhau nhưng mọi nhạc cụ đều phát ra tiếng nhạc khi người chơi tác động làm một bộ phận của nó rung động.',
        detailSections: [
          {
            heading: '1. Nhóm nhạc cụ gõ (gõ, đánh hoặc lắc)',
            points: [
              'Trống, thanh phách, đàn đá, chuông: Khi dùng dùi gõ lên mặt trống hoặc lắc chuông, mặt trống và thành chuông rung động phát ra âm thanh.',
            ],
          },
          {
            heading: '2. Nhóm nhạc cụ dây (gảy hoặc kéo vĩ)',
            points: [
              'Đàn ghi-ta, đàn tranh, đàn bầu, vi-ô-lông: Khi gảy hoặc kéo cung lên dây đàn, dây đàn rung động tạo ra các nốt nhạc cao thấp khác nhau.',
            ],
          },
          {
            heading: '3. Nhóm nhạc cụ hơi (thổi luồng không khí)',
            points: [
              'Sáo trúc, kèn đồng, kèn ác-mô-ni-ca: Khi thổi vào ống sáo, cột không khí bên trong ống rung động phát ra tiếng sáo ngân vang.',
            ],
          },
        ],
        examples: [
          'Nhạc cụ gõ: Trống trường, chiêng, chuông đồng (mặt trống, thành chuông rung).',
          'Nhạc cụ dây: Đàn ghi-ta, đàn bầu (dây đàn rung).',
          'Nhạc cụ hơi: Sáo trúc, kèn (cột không khí bên trong ống rung).',
        ],
        quickRemember: 'Nhạc cụ phát ra âm thanh bằng cách gõ (trống), gảy/kéo (ghi-ta) hoặc thổi (sáo).',
        narration:
          'Các nhạc cụ phát ra âm thanh theo ba cách chính: nhạc cụ gõ như trống và chuông rung mặt trống hoặc thành chuông; nhạc cụ dây như đàn ghi-ta rung dây đàn; nhạc cụ hơi như sáo trúc làm rung cột không khí bên trong ống.',
        visualType: 'sound-instruments',
      },
      {
        id: 'sound-6',
        branch: 'sound',
        title: 'Tiếng ồn, ô nhiễm tiếng ồn và cách bảo vệ đôi tai',
        guidingQuestion: 'Ô nhiễm tiếng ồn có tác hại gì? Em và mọi người cần làm gì để giảm tiếng ồn và bảo vệ đôi tai?',
        summary:
          'Tiếng ồn là những âm thanh quá to, kéo dài gây khó chịu và ảnh hưởng trực tiếp tới sức khỏe, đặc biệt là cơ quan thính giác.',
        detailSections: [
          {
            heading: '1. Tác hại của ô nhiễm tiếng ồn',
            points: [
              'Gây mất tập trung khi học tập, đau đầu, căng thẳng, mất ngủ.',
              'Tiếp xúc lâu dài với tiếng ồn lớn làm suy giảm thính lực, thậm chí gây điếc tai.',
            ],
          },
          {
            heading: '2. Các biện pháp giảm ô nhiễm tiếng ồn',
            points: [
              'Lắp ống giảm thanh cho động cơ xe máy, ô tô; dựng vách cách âm ngăn đường cao tốc với khu dân cư.',
              'Treo biển cấm bấm còi gần bệnh viện, trường học; trồng nhiều cây xanh xung quanh nhà để hấp thụ bớt sóng âm.',
              'Giữ trật tự nơi công cộng, đi nhẹ nói khẽ khi có người ốm hoặc đang nghỉ ngơi.',
            ],
          },
          {
            heading: '3. Bảo vệ đôi tai của em',
            points: [
              'Không nghe tai nghe hoặc loa với âm lượng quá to; tránh đứng sát nguồn âm lớn; không dùng vật sắc nhọn ngoáy tai.',
            ],
          },
        ],
        examples: [
          'Trồng hàng cây xanh quanh sân trường và nhà ở giúp cản bớt tiếng ồn từ mặt đường.',
          'Đóng cửa kính cách âm, nhắc nhau nói vừa đủ nghe trong thư viện và lớp học.',
        ],
        quickRemember: 'Trồng cây xanh, lắp ống giảm thanh, dựng vách cách âm và không nghe âm thanh quá to để bảo vệ đôi tai.',
        narration:
          'Tiếng ồn lớn kéo dài gây đau đầu, mất ngủ và hại thính giác. Để giảm ô nhiễm tiếng ồn, cần trồng nhiều cây xanh, lắp ống giảm thanh cho xe, dựng vách cách âm, cấm bấm còi gần trường học và bệnh viện.',
        visualType: 'sound-noise',
      },
    ],
  },
  {
    id: 'heat',
    title: 'NHIỆT',
    subtitle: 'Nóng lạnh, nhiệt độ, sự truyền nhiệt và tính dẫn nhiệt',
    keyTakeaways: [
      'Vật nóng có nhiệt độ cao hơn vật lạnh; dụng cụ đo nhiệt độ là nhiệt kế (đơn vị °C). Ghi nhớ: nước đá đang tan 0°C, cơ thể khỏe mạnh khoảng 37°C, nước sôi 100°C.',
      'Khi hai vật tiếp xúc nhau, nhiệt luôn truyền từ vật nóng hơn sang vật lạnh hơn cho đến khi nhiệt độ hai vật bằng nhau.',
      'Kim loại (nhôm, đồng, sắt) dẫn nhiệt tốt nên dùng làm thân nồi, xoong giúp nấu chín thức ăn nhanh (nhôm dẫn nhiệt tốt hơn nhựa).',
      'Gỗ, nhựa, vải, giấy, thủy tinh dẫn nhiệt kém nên dùng làm tay cầm xoong nồi để tránh bỏng và làm áo ấm giữ nhiệt.',
    ],
    summaryMindMap: [
      {
        title: 'Nóng, lạnh & Nhiệt độ',
        leaves: ['Đo chính xác bằng nhiệt kế (đơn vị °C)', 'Đá tan: 0°C · Cơ thể: 37°C · Nước sôi: 100°C'],
      },
      {
        title: 'Chiều truyền nhiệt',
        leaves: ['Truyền từ vật nóng hơn → vật lạnh hơn', 'Dừng lại khi hai vật có nhiệt độ bằng nhau'],
      },
      {
        title: 'Tính dẫn nhiệt',
        leaves: ['Dẫn nhiệt tốt (nhôm, đồng) → Làm thân nồi', 'Dẫn nhiệt kém (gỗ, nhựa, vải) → Tay cầm, áo ấm'],
      },
    ],
    nodes: [
      {
        id: 'heat-1',
        branch: 'heat',
        title: 'Nóng, lạnh và nhiệt độ',
        guidingQuestion: 'Nhiệt độ cho biết điều gì? Dùng dụng cụ gì để đo nhiệt độ và cần nhớ những mốc nhiệt độ nào?',
        summary:
          'Cảm giác bằng tay chỉ cho biết tương đối vật nào nóng hơn hay lạnh hơn; muốn biết chính xác độ nóng, lạnh phải đo bằng nhiệt kế.',
        detailSections: [
          {
            heading: '1. Khái niệm nóng, lạnh và nhiệt độ',
            points: [
              'Vật nóng hơn có nhiệt độ cao hơn; vật lạnh hơn có nhiệt độ thấp hơn.',
              'Đơn vị đo nhiệt độ thông dụng ở nước ta là độ C (ký hiệu: °C).',
            ],
          },
          {
            heading: '2. Dụng cụ đo nhiệt độ – Nhiệt kế',
            points: [
              'Có nhiều loại nhiệt kế phù hợp từng mục đích: nhiệt kế đo nhiệt độ cơ thể (y tế), nhiệt kế đo nhiệt độ không khí, nhiệt kế phòng thí nghiệm.',
            ],
          },
          {
            heading: '3. Các mốc nhiệt độ cần ghi nhớ',
            points: [
              'Nước đá đang tan: 0°C.',
              'Cơ thể người khỏe mạnh: khoảng 37°C (khi cao hơn 37,5°C – 38°C là dấu hiệu bị sốt).',
              'Nước đang sôi ở điều kiện bình thường: 100°C.',
            ],
          },
        ],
        examples: [
          'Dùng nhiệt kế điện tử đo trán hoặc kẹp nách để kiểm tra xem em có bị sốt hay không.',
          'Xem nhiệt kế treo tường để biết trời hôm nay nóng 35°C hay mát mẻ 22°C.',
        ],
        quickRemember: 'Đo nhiệt độ bằng nhiệt kế (đơn vị °C). Nước đá đang tan 0°C, cơ thể người 37°C, nước sôi 100°C.',
        narration:
          'Vật nóng có nhiệt độ cao hơn vật lạnh. Dụng cụ dùng để đo nhiệt độ là nhiệt kế với đơn vị độ C. Em hãy nhớ ba mốc quan trọng: nước đá đang tan là 0 độ C, cơ thể người khỏe mạnh khoảng 37 độ C và nước đang sôi là 100 độ C.',
        visualType: 'heat-temp',
      },
      {
        id: 'heat-2',
        branch: 'heat',
        title: 'Sự truyền nhiệt',
        guidingQuestion: 'Khi hai vật có nhiệt độ khác nhau tiếp xúc với nhau, nhiệt truyền theo chiều nào?',
        summary:
          'Khi đặt hai vật nóng và lạnh gần hoặc tiếp xúc với nhau, giữa chúng luôn xảy ra quá trình trao đổi nhiệt theo một chiều nhất định.',
        detailSections: [
          {
            heading: '1. Chiều truyền nhiệt',
            points: [
              'Nhiệt luôn truyền từ vật nóng hơn (có nhiệt độ cao hơn) sang vật lạnh hơn (có nhiệt độ thấp hơn).',
              'Vật nóng hơn tỏa nhiệt nên nguội dần đi; vật lạnh hơn thu nhiệt nên nóng dần lên.',
            ],
          },
          {
            heading: '2. Khi nào quá trình truyền nhiệt dừng lại?',
            points: [
              'Quá trình truyền nhiệt diễn ra cho đến khi cả hai vật đạt cùng một nhiệt độ bằng nhau.',
            ],
          },
        ],
        examples: [
          'Cắm chiếc thìa kim loại vào bát canh nóng: nhiệt truyền từ canh nóng sang thìa làm thìa nóng lên.',
          'Đặt cốc nước đá trong chậu nước nóng: nhiệt truyền từ nước nóng qua thành cốc làm đá tan chảy thành nước.',
          'Để cốc nước nóng ngoài bàn một lúc: nước truyền nhiệt ra không khí xung quanh nên nguội dần.',
        ],
        quickRemember: 'Nhiệt luôn truyền từ vật nóng hơn sang vật lạnh hơn cho đến khi bằng nhau.',
        narration:
          'Khi hai vật có nhiệt độ khác nhau tiếp xúc nhau, nhiệt luôn truyền từ vật nóng hơn sang vật lạnh hơn. Vật nóng hơn sẽ nguội dần đi còn vật lạnh hơn sẽ nóng dần lên cho tới khi nhiệt độ hai vật bằng nhau.',
        visualType: 'heat-transfer',
      },
      {
        id: 'heat-3',
        branch: 'heat',
        title: 'Tính dẫn nhiệt và ứng dụng trong đời sống',
        guidingQuestion: 'Phân biệt vật dẫn nhiệt tốt và vật dẫn nhiệt kém? Con người ứng dụng tính dẫn nhiệt như thế nào?',
        summary:
          'Các vật liệu khác nhau có khả năng truyền nhiệt nhanh chậm khác nhau. Hiểu rõ đặc tính này giúp chúng ta nấu ăn tiết kiệm và an toàn tránh bỏng.',
        detailSections: [
          {
            heading: '1. Vật dẫn nhiệt tốt',
            points: [
              'Là những vật cho nhiệt truyền qua nhanh, chủ yếu là các kim loại như nhôm, đồng, sắt, inox.',
              'Thí nghiệm minh chứng: Trong cùng chậu nước nóng, nước đá ở cốc nhôm tan nhanh hơn hẳn cốc nhựa → nhôm dẫn nhiệt tốt hơn nhựa.',
            ],
          },
          {
            heading: '2. Vật dẫn nhiệt kém (vật cách nhiệt)',
            points: [
              'Là những vật cho nhiệt truyền qua rất chậm như gỗ, nhựa, vải, len, giấy, thủy tinh, xốp, không khí.',
            ],
          },
          {
            heading: '3. Ứng dụng thông minh trong cuộc sống',
            points: [
              'Thân xoong, nồi, chảo, ấm đun làm bằng nhôm hoặc inox (dẫn nhiệt tốt) để nấu thức ăn nhanh chín và tiết kiệm nhiên liệu.',
              'Quai nồi, cán chảo làm bằng nhựa chịu nhiệt hoặc gỗ (dẫn nhiệt kém) để cầm nắm không bị bỏng tay.',
              'Mùa đông mặc áo len, áo bông và dùng giỏ ủ ấm trà vì len, bông và lớp không khí ở giữa dẫn nhiệt kém giúp giữ ấm lâu.',
            ],
          },
        ],
        examples: [
          'Vật dẫn nhiệt tốt: Xoong nhôm, chảo gang, ấm đồng, thìa inox.',
          'Vật dẫn nhiệt kém: Cánh cửa gỗ, tấm kính trong, quyển sách, cốc nhựa, găng tay vải lót nồi.',
        ],
        quickRemember: 'Kim loại (nhôm, đồng, sắt) dẫn nhiệt tốt dùng làm thân nồi; gỗ, nhựa, vải dẫn nhiệt kém dùng làm tay cầm tránh bỏng.',
        narration:
          'Các kim loại như nhôm, đồng, sắt dẫn nhiệt rất tốt nên được dùng làm thân xoong, nồi, chảo giúp nấu chín thức ăn nhanh. Còn gỗ, nhựa, thủy tinh, giấy và vải dẫn nhiệt kém nên dùng làm tay cầm nồi để tránh bị bỏng và làm áo ấm giữ nhiệt vào mùa đông.',
        visualType: 'heat-conduct',
      },
    ],
  },
];

export interface MindMapFillSlot {
  id: string;
  branch: TopicKey;
  prompt: string;
  correctKeyword: string;
}

export const MIND_MAP_FILL_SLOTS: MindMapFillSlot[] = [
  {
    id: 'slot-light-1',
    branch: 'light',
    prompt: 'Trong không khí, ánh sáng truyền đi theo...',
    correctKeyword: 'Đường thẳng',
  },
  {
    id: 'slot-light-2',
    branch: 'light',
    prompt: 'Tấm kính trong là vật...',
    correctKeyword: 'Cho ánh sáng truyền qua',
  },
  {
    id: 'slot-sound-1',
    branch: 'sound',
    prompt: 'Mọi vật khi phát ra âm thanh đều...',
    correctKeyword: 'Rung động',
  },
  {
    id: 'slot-sound-2',
    branch: 'sound',
    prompt: 'Âm thanh truyền qua chất rắn, chất lỏng và...',
    correctKeyword: 'Chất khí',
  },
  {
    id: 'slot-heat-1',
    branch: 'heat',
    prompt: 'Dụng cụ dùng để đo nhiệt độ là...',
    correctKeyword: 'Nhiệt kế',
  },
  {
    id: 'slot-heat-2',
    branch: 'heat',
    prompt: 'Nhôm là vật dẫn nhiệt tốt, còn nhựa và gỗ là...',
    correctKeyword: 'Vật dẫn nhiệt kém',
  },
];

export interface SortableObjectItem {
  id: 'glass' | 'book' | 'aluminum-pot' | 'wood-door';
  name: string;
  shortDesc: string;
  lightGroup: 'transparent' | 'opaque';
  heatGroup: 'good' | 'poor';
  lightExplain: string;
  heatExplain: string;
}

export const CLASSIFY_OBJECTS: SortableObjectItem[] = [
  {
    id: 'glass',
    name: 'Tấm kính trong',
    shortDesc: 'Thủy tinh trong suốt',
    lightGroup: 'transparent',
    heatGroup: 'poor',
    lightExplain: 'Tấm kính trong suốt cho hầu hết ánh sáng truyền qua nên ta nhìn xuyên qua được.',
    heatExplain: 'Thủy tinh là vật dẫn nhiệt kém hơn rất nhiều so với kim loại.',
  },
  {
    id: 'book',
    name: 'Quyển sách',
    shortDesc: 'Làm bằng giấy dày',
    lightGroup: 'opaque',
    heatGroup: 'poor',
    lightExplain: 'Quyển sách bằng giấy dày chặn đường truyền ánh sáng, tạo ra bóng phía sau.',
    heatExplain: 'Giấy không phải kim loại nên dẫn nhiệt kém.',
  },
  {
    id: 'aluminum-pot',
    name: 'Xoong nhôm',
    shortDesc: 'Làm bằng kim loại nhôm',
    lightGroup: 'opaque',
    heatGroup: 'good',
    lightExplain: 'Xoong nhôm bằng kim loại đặc nên cản hoàn toàn ánh sáng.',
    heatExplain: 'Nhôm là kim loại dẫn nhiệt rất tốt, giúp truyền nhiệt nhanh để nấu chín thức ăn.',
  },
  {
    id: 'wood-door',
    name: 'Cánh cửa gỗ',
    shortDesc: 'Làm bằng gỗ tự nhiên',
    lightGroup: 'opaque',
    heatGroup: 'poor',
    lightExplain: 'Cánh cửa gỗ dày không cho ánh sáng truyền qua.',
    heatExplain: 'Gỗ dẫn nhiệt kém nên thường được dùng làm tay cầm nồi, chảo để tránh bỏng.',
  },
];

export interface NoiseOption {
  id: 'A' | 'B' | 'C' | 'D' | 'E';
  label: string;
  isCorrect: boolean;
  feedback: string;
}

export const NOISE_PROTECTION_OPTIONS: NoiseOption[] = [
  {
    id: 'A',
    label: 'Lắp ống giảm âm thanh cho động cơ ô tô, xe máy.',
    isCorrect: true,
    feedback: 'Chính xác! Ống giảm thanh giúp giảm tiếng nổ ồn ào từ động cơ xe cộ trên đường phố.',
  },
  {
    id: 'B',
    label: 'Treo biển báo cấm bấm còi ở những nơi gần bệnh viện, trường học.',
    isCorrect: true,
    feedback: 'Tuyệt vời! Bệnh viện cần yên tĩnh cho người bệnh nghỉ ngơi và trường học cần yên tĩnh để học tập.',
  },
  {
    id: 'C',
    label: 'Dựng các tấm cách âm ngăn đường cao tốc với khu dân cư ven đường.',
    isCorrect: true,
    feedback: 'Rất đúng! Tấm cách âm cản bớt sóng âm lớn từ đường cao tốc lan vào nhà dân.',
  },
  {
    id: 'D',
    label: 'Nô đùa, hò hét trong nhà khi mẹ đang ốm.',
    isCorrect: false,
    feedback: 'Ôi, Robot ENER nhắc nhỏ nhé! Khi mẹ đang ốm, hò hét sẽ tạo thêm tiếng ồn làm mẹ mệt mỏi hơn. Chúng ta cần đi nhẹ, nói khẽ để mẹ nghỉ ngơi!',
  },
  {
    id: 'E',
    label: 'Trồng cây xanh xung quanh nhà.',
    isCorrect: true,
    feedback: 'Xuất sắc! Tán lá cây xanh vừa làm mát không khí vừa giúp cản và hấp thụ bớt tiếng ồn.',
  },
];

export interface QuizQuestion {
  id: number;
  topic: TopicKey;
  question: string;
  options: { id: 'A' | 'B' | 'C' | 'D'; text: string }[];
  correctId: 'A' | 'B' | 'C' | 'D';
  explanation: string;
}

export const ARENA_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    topic: 'light',
    question: 'Vật nào sau đây tự phát sáng?',
    options: [
      { id: 'A', text: 'Mặt Trăng.' },
      { id: 'B', text: 'Mặt Trời.' },
      { id: 'C', text: 'Quyển sách.' },
      { id: 'D', text: 'Chiếc bàn.' },
    ],
    correctId: 'B',
    explanation: 'Mặt Trời là nguồn sáng tự nhiên tự phát ra ánh sáng. Mặt Trăng, quyển sách và chiếc bàn chỉ là vật được chiếu sáng.',
  },
  {
    id: 2,
    topic: 'light',
    question: 'Vật nào cho ánh sáng truyền qua?',
    options: [
      { id: 'A', text: 'Tấm kính trong.' },
      { id: 'B', text: 'Tấm gỗ.' },
      { id: 'C', text: 'Quyển vở.' },
      { id: 'D', text: 'Xoong nhôm.' },
    ],
    correctId: 'A',
    explanation: 'Tấm kính trong suốt cho hầu hết ánh sáng truyền qua; còn tấm gỗ, quyển vở và xoong nhôm là vật cản ánh sáng.',
  },
  {
    id: 3,
    topic: 'light',
    question: 'Trong môi trường trong suốt và đồng tính, ánh sáng truyền theo đường nào?',
    options: [
      { id: 'A', text: 'Đường cong.' },
      { id: 'B', text: 'Đường tròn.' },
      { id: 'C', text: 'Đường thẳng.' },
      { id: 'D', text: 'Đường gấp khúc.' },
    ],
    correctId: 'C',
    explanation: 'Ánh sáng luôn truyền đi theo đường thẳng trong môi trường trong suốt và đồng tính như không khí.',
  },
  {
    id: 4,
    topic: 'light',
    question: 'Bóng của vật xuất hiện khi nào?',
    options: [
      { id: 'A', text: 'Khi vật cản đường truyền của ánh sáng.' },
      { id: 'B', text: 'Khi không có ánh sáng.' },
      { id: 'C', text: 'Khi vật phát ra âm thanh.' },
      { id: 'D', text: 'Khi vật nóng lên.' },
    ],
    correctId: 'A',
    explanation: 'Khi một vật cản ánh sáng được chiếu sáng, vùng phía sau vật không nhận được ánh sáng sẽ tạo thành bóng của vật.',
  },
  {
    id: 5,
    topic: 'sound',
    question: 'Khi phát ra âm thanh, vật thường có hiện tượng gì?',
    options: [
      { id: 'A', text: 'Phát sáng.' },
      { id: 'B', text: 'Đổi màu.' },
      { id: 'C', text: 'Tan chảy.' },
      { id: 'D', text: 'Rung động.' },
    ],
    correctId: 'D',
    explanation: 'Mọi vật khi phát ra âm thanh đều rung động, ví dụ mặt trống rung khi gõ hoặc dây đàn rung khi gảy.',
  },
  {
    id: 6,
    topic: 'sound',
    question: 'Âm thanh có thể truyền qua những môi trường nào?',
    options: [
      { id: 'A', text: 'Chỉ chất khí.' },
      { id: 'B', text: 'Chất rắn, chất lỏng và chất khí.' },
      { id: 'C', text: 'Chỉ chất lỏng.' },
      { id: 'D', text: 'Chỉ chất rắn.' },
    ],
    correctId: 'B',
    explanation: 'Âm thanh truyền được qua cả ba môi trường: chất khí (không khí), chất lỏng (nước) và chất rắn (gỗ, kim loại...).',
  },
  {
    id: 7,
    topic: 'sound',
    question: 'Việc làm nào giúp giảm ô nhiễm tiếng ồn?',
    options: [
      { id: 'A', text: 'Bấm còi xe liên tục.' },
      { id: 'B', text: 'Mở loa thật to.' },
      { id: 'C', text: 'Trồng cây xanh.' },
      { id: 'D', text: 'Hò hét trong lớp.' },
    ],
    correctId: 'C',
    explanation: 'Trồng cây xanh xung quanh nhà, trường học và ven đường giúp hấp thụ, cản bớt sóng âm và giảm ô nhiễm tiếng ồn.',
  },
  {
    id: 8,
    topic: 'heat',
    question: 'Dụng cụ nào dùng để đo nhiệt độ?',
    options: [
      { id: 'A', text: 'Thước kẻ.' },
      { id: 'B', text: 'Đồng hồ.' },
      { id: 'C', text: 'Cân.' },
      { id: 'D', text: 'Nhiệt kế.' },
    ],
    correctId: 'D',
    explanation: 'Nhiệt kế là dụng cụ chuyên dùng để đo nhiệt độ của cơ thể, nước hoặc không khí.',
  },
  {
    id: 9,
    topic: 'heat',
    question: 'Nhiệt truyền theo chiều nào?',
    options: [
      { id: 'A', text: 'Từ vật nóng hơn sang vật lạnh hơn.' },
      { id: 'B', text: 'Từ vật lạnh hơn sang vật nóng hơn.' },
      { id: 'C', text: 'Không truyền giữa các vật.' },
      { id: 'D', text: 'Luôn truyền từ dưới lên trên.' },
    ],
    correctId: 'A',
    explanation: 'Trong tự nhiên, nhiệt luôn truyền từ vật có nhiệt độ cao hơn (nóng hơn) sang vật có nhiệt độ thấp hơn (lạnh hơn).',
  },
  {
    id: 10,
    topic: 'heat',
    question: 'Vật nào dẫn nhiệt tốt nhất trong các vật sau?',
    options: [
      { id: 'A', text: 'Gỗ.' },
      { id: 'B', text: 'Nhựa.' },
      { id: 'C', text: 'Nhôm.' },
      { id: 'D', text: 'Vải.' },
    ],
    correctId: 'C',
    explanation: 'Nhôm là kim loại dẫn nhiệt rất tốt; trong khi gỗ, nhựa và vải đều là vật dẫn nhiệt kém.',
  },
  {
    id: 11,
    topic: 'heat',
    question: 'Vì sao tay cầm của nhiều loại xoong, nồi được làm bằng nhựa chịu nhiệt hoặc gỗ?',
    options: [
      { id: 'A', text: 'Vì dẫn nhiệt tốt.' },
      { id: 'B', text: 'Vì dẫn nhiệt kém, giúp hạn chế bị bỏng.' },
      { id: 'C', text: 'Vì phát sáng.' },
      { id: 'D', text: 'Vì tạo ra âm thanh.' },
    ],
    correctId: 'B',
    explanation: 'Nhựa chịu nhiệt và gỗ dẫn nhiệt kém nên khi nấu ăn, tay cầm không bị quá nóng, bảo vệ bàn tay không bị bỏng.',
  },
  {
    id: 12,
    topic: 'light',
    question: 'Buổi sáng, bóng của ngôi nhà thường đổ về phía nào?',
    options: [
      { id: 'A', text: 'Đông.' },
      { id: 'B', text: 'Nam.' },
      { id: 'C', text: 'Bắc.' },
      { id: 'D', text: 'Tây.' },
    ],
    correctId: 'D',
    explanation: 'Buổi sáng Mặt Trời mọc ở phía Đông và chiếu sáng từ phía Đông, nên bóng ngôi nhà luôn đổ về phía đối diện là phía Tây.',
  },
];

export const LESSON_PLAN_TIMELINE = [
  { activity: 'Khởi động', content: 'Gặp gỡ Robot ENER & chia sẻ câu hỏi khởi động', duration: '3 phút', screen: 'home' as const },
  { activity: 'Ôn tập', content: 'Sơ đồ tư duy tương tác & ghép từ khóa 3 nhánh', duration: '5 phút', screen: 'mindmap' as const },
  { activity: 'Luyện tập', content: 'Chinh phục 3 viên pha lê: Ánh sáng – Âm thanh – Nhiệt', duration: '15 phút', screen: 'challenges' as const },
  { activity: 'Củng cố', content: 'Đấu trường tri thức (12 câu hỏi trắc nghiệm)', duration: '10 phút', screen: 'quiz' as const },
  { activity: 'Đánh giá', content: 'Vinh danh nhà khoa học nhí & trao chứng nhận điện tử', duration: '2 phút', screen: 'honors' as const },
];
