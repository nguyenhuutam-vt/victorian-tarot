window.TAROT_DECK = (() => {
  const major = [
    {
      id: "major-0",
      number: 0,
      roman: "0",
      name: "The Fool",
      nameVi: "Kẻ Khờ",
      victorian: "The Young Traveller",
      victorianVi: "Người Lữ Hành Trẻ",
      keywords: ["khởi đầu", "tự do", "ngây thơ"],
      upright:
        "Một khởi đầu mới mở ra như chuyến tàu rời ga buổi sớm. Hãy bước đi với lòng tin, dù hành trang còn nhẹ và con đường chưa rõ.",
      reversed:
        "Sự liều lĩnh thiếu suy xét, hoặc nỗi sợ khiến bạn đứng mãi trên bậc thềm. Cần nhìn lại hành lý tinh thần trước khi lên đường.",
      scene: "fool",
    },
    {
      id: "major-1",
      number: 1,
      roman: "I",
      name: "The Magician",
      nameVi: "Nhà Ảo Thuật",
      victorian: "The Conjuror",
      victorianVi: "Người Làm Ảo Thuật",
      keywords: ["ý chí", "kỹ năng", "biểu hiện"],
      upright:
        "Bạn có đủ công cụ trên bàn: trí tuệ, lời nói, tay nghề và ý chí. Đây là lúc biến ý tưởng thành việc làm cụ thể.",
      reversed:
        "Tài năng bị dùng để che mắt, hoặc bạn chưa tin vào khả năng của chính mình. Hãy trở lại với sự chân thật.",
      scene: "magician",
    },
    {
      id: "major-2",
      number: 2,
      roman: "II",
      name: "The High Priestess",
      nameVi: "Nữ Tư Tế",
      victorian: "The Medium",
      victorianVi: "Người Đồng Cốt",
      keywords: ["trực giác", "bí mật", "nội tâm"],
      upright:
        "Như buổi gọi hồn trong phòng khách tối đèn, sự thật đến từ im lặng. Hãy lắng nghe trực giác hơn là lời đồn ngoài phố.",
      reversed:
        "Bí mật bị giữ quá lâu, hoặc bạn đang bỏ qua tiếng nói bên trong. Cần phân biệt linh cảm với ảo tưởng.",
      scene: "priestess",
    },
    {
      id: "major-3",
      number: 3,
      roman: "III",
      name: "The Empress",
      nameVi: "Hoàng Hậu",
      victorian: "The Matriarch",
      victorianVi: "Người Mẹ Của Nhà",
      keywords: ["sung túc", "nuôi dưỡng", "sáng tạo"],
      upright:
        "Sự chăm sóc, vẻ đẹp và đời sống gia đình đang nở như vườn hồng sau mưa. Hãy nuôi dưỡng điều bạn yêu.",
      reversed:
        "Sự cho đi quá mức, hoặc ngôi nhà thiếu hơi ấm. Cần cân bằng giữa chăm người khác và chăm chính mình.",
      scene: "empress",
    },
    {
      id: "major-4",
      number: 4,
      roman: "IV",
      name: "The Emperor",
      nameVi: "Hoàng Đế",
      victorian: "The Patriarch",
      victorianVi: "Người Chủ Gia Đình",
      keywords: ["trật tự", "quyền lực", "kỷ luật"],
      upright:
        "Cấu trúc, luật lệ và trách nhiệm dựng nên một mái nhà vững. Hãy lãnh đạo bằng sự rõ ràng và công bằng.",
      reversed:
        "Sự cứng nhắc, độc đoán, hoặc thiếu một người đứng mũi chịu sào. Quyền lực cần đi cùng lòng nhân.",
      scene: "emperor",
    },
    {
      id: "major-5",
      number: 5,
      roman: "V",
      name: "The Hierophant",
      nameVi: "Giáo Hoàng",
      victorian: "The Vicar",
      victorianVi: "Cha Xứ",
      keywords: ["truyền thống", "học hỏi", "nghi lễ"],
      upright:
        "Giáo lý, thầy dạy và nghi thức cộng đồng đang dẫn đường. Có giá trị trong việc học từ những gì đã được thử thách.",
      reversed:
        "Giáo điều cứng nhắc, hoặc bạn cần một con đường tinh thần riêng ngoài khuôn khổ nhà thờ.",
      scene: "hierophant",
    },
    {
      id: "major-6",
      number: 6,
      roman: "VI",
      name: "The Lovers",
      nameVi: "Đôi Tình Nhân",
      victorian: "The Betrothal",
      victorianVi: "Lễ Đính Hôn",
      keywords: ["lựa chọn", "gắn kết", "hòa hợp"],
      upright:
        "Một sự lựa chọn của trái tim, như lời hứa trước gia đình và xã hội. Hãy chọn điều khớp với giá trị thật của bạn.",
      reversed:
        "Lệch nhịp trong quan hệ, hoặc một quyết định bị trì hoãn vì sợ dư luận. Cần thành thật với chính mình.",
      scene: "lovers",
    },
    {
      id: "major-7",
      number: 7,
      roman: "VII",
      name: "The Chariot",
      nameVi: "Cỗ Xe",
      victorian: "The Carriage",
      victorianVi: "Cỗ Xe Ngựa",
      keywords: ["ý chí", "chiến thắng", "kiểm soát"],
      upright:
        "Bạn đang cầm cương hai hướng đối lập và vẫn tiến về phía trước. Kỷ luật và quyết tâm sẽ đưa bạn tới đích.",
      reversed:
        "Mất phương hướng, nóng vội, hoặc bị kéo bởi những ham muốn trái chiều. Hãy dừng lại và nắm lại dây cương.",
      scene: "chariot",
    },
    {
      id: "major-8",
      number: 8,
      roman: "VIII",
      name: "Strength",
      nameVi: "Sức Mạnh",
      victorian: "Fortitude",
      victorianVi: "Đức Kiên Cường",
      keywords: ["can đảm", "dịu dàng", "tự chủ"],
      upright:
        "Sức mạnh thật nằm ở sự dịu dàng chế ngự bản năng, như người phụ nữ đặt tay lên bờm sư tử mà không cần roi.",
      reversed:
        "Tự ti, nóng giận, hoặc dùng sức để ép buộc. Hãy trở lại với lòng can đảm điềm tĩnh.",
      scene: "strength",
    },
    {
      id: "major-9",
      number: 9,
      roman: "IX",
      name: "The Hermit",
      nameVi: "Ẩn Sĩ",
      victorian: "The Scholar",
      victorianVi: "Nhà Thông Thái",
      keywords: ["chiêm nghiệm", "cô độc", "ánh sáng"],
      upright:
        "Rút vào thư viện, thắp một ngọn đèn và tìm câu trả lời bên trong. Sự cô độc lúc này là món quà.",
      reversed:
        "Cô lập quá mức, hoặc từ chối lời khuyên cần thiết. Đèn vẫn sáng, nhưng bạn cần mở cửa sổ.",
      scene: "hermit",
    },
    {
      id: "major-10",
      number: 10,
      roman: "X",
      name: "Wheel of Fortune",
      nameVi: "Bánh Xe Số Phận",
      victorian: "The Industrial Wheel",
      victorianVi: "Bánh Xe Công Nghiệp",
      keywords: ["chu kỳ", "vận may", "thay đổi"],
      upright:
        "Vòng quay của thời cuộc đang đổi chiều. Hãy nắm lấy cơ hội khi bánh xe đưa bạn lên cao.",
      reversed:
        "Kháng cự thay đổi, hoặc một chu kỳ khó khăn đang lặp lại. Hãy học bài học thay vì chỉ trách vận rủi.",
      scene: "wheel",
    },
    {
      id: "major-11",
      number: 11,
      roman: "XI",
      name: "Justice",
      nameVi: "Công Lý",
      victorian: "The Magistrate",
      victorianVi: "Quan Tòa",
      keywords: ["công bằng", "sự thật", "trách nhiệm"],
      upright:
        "Cán cân và thanh kiếm đòi hỏi sự trung thực. Quyết định lúc này cần dựa trên sự thật, không phải cảm tính.",
      reversed:
        "Thiên vị, trốn tránh hậu quả, hoặc một phán xét chưa công bằng. Hãy nhìn thẳng vào phần trách nhiệm của mình.",
      scene: "justice",
    },
    {
      id: "major-12",
      number: 12,
      roman: "XII",
      name: "The Hanged Man",
      nameVi: "Người Treo Ngược",
      victorian: "The Suspended",
      victorianVi: "Kẻ Bị Treo Lại",
      keywords: ["buông bỏ", "góc nhìn mới", "chờ đợi"],
      upright:
        "Tạm dừng không phải thất bại. Khi nhìn đời từ một góc khác, bạn sẽ thấy điều trước đây bị che khuất.",
      reversed:
        "Trì hoãn vô ích, hy sinh không cần thiết, hoặc từ chối thay đổi góc nhìn. Đã đến lúc hạ mình xuống đất.",
      scene: "hanged",
    },
    {
      id: "major-13",
      number: 13,
      roman: "XIII",
      name: "Death",
      nameVi: "Cái Chết",
      victorian: "The Mourning",
      victorianVi: "Tang Lễ",
      keywords: ["kết thúc", "chuyển hóa", "buông bỏ"],
      upright:
        "Một chương đời khép lại như tấm voan đen trên khung cửa. Sự kết thúc này mở đường cho hình hài mới.",
      reversed:
        "Bám víu quá khứ, sợ thay đổi, hoặc một quá trình chuyển hóa bị kéo dài. Hãy để điều đã hết được yên nghỉ.",
      scene: "death",
    },
    {
      id: "major-14",
      number: 14,
      roman: "XIV",
      name: "Temperance",
      nameVi: "Tiết Độ",
      victorian: "Moderation",
      victorianVi: "Sự Điều Độ",
      keywords: ["cân bằng", "kiên nhẫn", "hòa hợp"],
      upright:
        "Pha trà đúng độ, sống đúng nhịp. Sự kiên nhẫn và dung hòa sẽ chữa lành những thái cực.",
      reversed:
        "Mất cân bằng, thái quá, hoặc thiếu kiên nhẫn với quá trình. Hãy trở lại nhịp sống vừa phải.",
      scene: "temperance",
    },
    {
      id: "major-15",
      number: 15,
      roman: "XV",
      name: "The Devil",
      nameVi: "Ác Quỷ",
      victorian: "Temptation",
      victorianVi: "Sự Cám Dỗ",
      keywords: ["ràng buộc", "dục vọng", "bóng tối"],
      upright:
        "Những sợi xích thường do chính ta tự đeo: thói quen, danh vọng, hoặc một thú vui không buông được. Hãy nhìn rõ chúng.",
      reversed:
        "Bạn đang bắt đầu tháo xiềng. Nhận ra sự phụ thuộc là bước đầu để lấy lại tự do.",
      scene: "devil",
    },
    {
      id: "major-16",
      number: 16,
      roman: "XVI",
      name: "The Tower",
      nameVi: "Tòa Tháp",
      victorian: "The Collapse",
      victorianVi: "Sự Sụp Đổ",
      keywords: ["đổ vỡ", "thức tỉnh", "bất ngờ"],
      upright:
        "Một cấu trúc tưởng vững chắc bỗng nứt. Cú sốc này phá đi ảo tưởng để sự thật được nhìn thấy.",
      reversed:
        "Bạn đang trì hoãn một sự sụp đổ cần thiết, hoặc nỗi sợ biến cố lớn hơn biến cố thật. Hãy chuẩn bị nền móng mới.",
      scene: "tower",
    },
    {
      id: "major-17",
      number: 17,
      roman: "XVII",
      name: "The Star",
      nameVi: "Ngôi Sao",
      victorian: "Hope",
      victorianVi: "Niềm Hy Vọng",
      keywords: ["hy vọng", "chữa lành", "cảm hứng"],
      upright:
        "Sau cơn bão, bầu trời đêm lại hiện sao. Đây là thời khắc chữa lành, tin tưởng và mở lòng trở lại.",
      reversed:
        "Mất niềm tin, hoặc hy vọng bị che bởi mệt mỏi. Ánh sao vẫn còn, chỉ cần bạn ngẩng lên.",
      scene: "star",
    },
    {
      id: "major-18",
      number: 18,
      roman: "XVIII",
      name: "The Moon",
      nameVi: "Mặt Trăng",
      victorian: "The Fog",
      victorianVi: "Sương Mù",
      keywords: ["ảo ảnh", "tiềm thức", "bất an"],
      upright:
        "Sương London che lối đi. Không phải mọi thứ đều như vẻ ngoài; hãy đi chậm và tin vào cảm giác sâu hơn.",
      reversed:
        "Sương đang tan. Nỗi sợ được gọi tên, và sự thật dần lộ ra khỏi giấc mơ.",
      scene: "moon",
    },
    {
      id: "major-19",
      number: 19,
      roman: "XIX",
      name: "The Sun",
      nameVi: "Mặt Trời",
      victorian: "The Garden Party",
      victorianVi: "Tiệc Ngoài Vườn",
      keywords: ["niềm vui", "thành công", "sức sống"],
      upright:
        "Ánh nắng sau những năm tháng u ám. Thành công, sự rõ ràng và niềm vui giản dị đang đến gần.",
      reversed:
        "Niềm vui bị trì hoãn, hoặc bạn chưa cho phép mình tận hưởng. Ánh sáng vẫn đó, chỉ cần kéo rèm.",
      scene: "sun",
    },
    {
      id: "major-20",
      number: 20,
      roman: "XX",
      name: "Judgement",
      nameVi: "Phán Xét",
      victorian: "The Awakening",
      victorianVi: "Sự Thức Tỉnh",
      keywords: ["tái sinh", "tiếng gọi", "tha thứ"],
      upright:
        "Một tiếng gọi từ bên trong bảo bạn đứng dậy. Hãy nhìn lại đời mình với lòng tha thứ và chọn bước tiếp.",
      reversed:
        "Tự phán xét quá khắc nghiệt, hoặc bỏ lỡ tiếng gọi vì sợ thay đổi. Hãy lắng nghe lần nữa.",
      scene: "judgement",
    },
    {
      id: "major-21",
      number: 21,
      roman: "XXI",
      name: "The World",
      nameVi: "Thế Giới",
      victorian: "The Grand Tour",
      victorianVi: "Chuyến Du Hành Lớn",
      keywords: ["hoàn tất", "hội nhập", "viên mãn"],
      upright:
        "Một vòng đời khép lại trọn vẹn. Bạn đã đi đủ xa để hiểu mình thuộc về đâu, và sẵn sàng cho vòng mới.",
      reversed:
        "Gần hoàn thành nhưng còn một nút thắt. Hãy kết thúc việc dang dở trước khi mở chương mới.",
      scene: "world",
    },
  ];

  const suits = [
    {
      id: "wands",
      name: "Wands",
      nameVi: "Gậy",
      victorian: "Walking Staves",
      victorianVi: "Gậy chống & ngọn lửa",
      element: "Lửa",
      theme: "ý chí, nghề nghiệp, sáng tạo",
      color: "#8b3a2a",
    },
    {
      id: "cups",
      name: "Cups",
      nameVi: "Cốc",
      victorian: "Tea & Chalices",
      victorianVi: "Trà chiều & chén bạc",
      element: "Nước",
      theme: "cảm xúc, quan hệ, trực giác",
      color: "#2f4d6e",
    },
    {
      id: "swords",
      name: "Swords",
      nameVi: "Kiếm",
      victorian: "Rapiers",
      victorianVi: "Kiếm quý tộc",
      element: "Khí",
      theme: "trí tuệ, xung đột, sự thật",
      color: "#3d4a3a",
    },
    {
      id: "pentacles",
      name: "Pentacles",
      nameVi: "Tiền",
      victorian: "Sovereigns",
      victorianVi: "Đồng sovereign & đồng hồ",
      element: "Đất",
      theme: "của cải, nghề, thân thể",
      color: "#7a5a1e",
    },
  ];

  const ranks = [
    { id: "ace", rank: 1, name: "Ace", nameVi: "Át", court: false },
    { id: "2", rank: 2, name: "Two", nameVi: "Hai", court: false },
    { id: "3", rank: 3, name: "Three", nameVi: "Ba", court: false },
    { id: "4", rank: 4, name: "Four", nameVi: "Bốn", court: false },
    { id: "5", rank: 5, name: "Five", nameVi: "Năm", court: false },
    { id: "6", rank: 6, name: "Six", nameVi: "Sáu", court: false },
    { id: "7", rank: 7, name: "Seven", nameVi: "Bảy", court: false },
    { id: "8", rank: 8, name: "Eight", nameVi: "Tám", court: false },
    { id: "9", rank: 9, name: "Nine", nameVi: "Chín", court: false },
    { id: "10", rank: 10, name: "Ten", nameVi: "Mười", court: false },
    { id: "page", rank: 11, name: "Page", nameVi: "Người Hầu", court: true, victorian: "Messenger", victorianVi: "Người Đưa Tin" },
    { id: "knight", rank: 12, name: "Knight", nameVi: "Kỵ Sĩ", court: true, victorian: "Cavalier", victorianVi: "Kỵ Sĩ" },
    { id: "queen", rank: 13, name: "Queen", nameVi: "Phu Nhân", court: true, victorian: "Lady", victorianVi: "Phu Nhân" },
    { id: "king", rank: 14, name: "King", nameVi: "Quý Ông", court: true, victorian: "Lord", victorianVi: "Quý Ông" },
  ];

  const minorMeanings = {
    wands: {
      ace: {
        keywords: ["tia lửa", "cảm hứng", "khởi sự"],
        upright: "Một ý tưởng mới bùng lên như que diêm trong phòng tối. Hãy bắt tay vào việc khi ngọn lửa còn nóng.",
        reversed: "Cảm hứng tắt sớm, hoặc dự định bị trì hoãn. Cần tìm lại lý do khiến bạn muốn bắt đầu.",
      },
      2: {
        keywords: ["kế hoạch", "tầm nhìn", "lựa chọn"],
        upright: "Bạn đứng trên ban công nhìn ra thế giới và cân nhắc bước tiếp. Kế hoạch đã có, cần quyết định hướng đi.",
        reversed: "Sợ rời vùng an toàn, hoặc kế hoạch còn mơ hồ. Hãy thu hẹp tầm nhìn thành một bước cụ thể.",
      },
      3: {
        keywords: ["mở rộng", "chờ đợi", "viễn kiến"],
        upright: "Những con tàu đã ra khơi. Công sức ban đầu đang trên đường trở về dưới dạng cơ hội.",
        reversed: "Chậm trễ, thiếu tầm nhìn xa, hoặc hợp tác chưa thông. Hãy kiên nhẫn nhưng đừng đứng yên.",
      },
      4: {
        keywords: ["ăn mừng", "ổn định", "mái nhà"],
        upright: "Một cột mốc đáng nâng ly. Ngôi nhà, công việc hoặc cộng đồng đang ở thế vững.",
        reversed: "Lễ hội bị hoãn, hoặc nền tảng chưa chắc như vẻ ngoài. Cần củng cố trước khi ăn mừng.",
      },
      5: {
        keywords: ["cạnh tranh", "va chạm", "thử thách"],
        upright: "Nhiều ý chí va vào nhau như gậy trong sân tập. Xung đột này có thể rèn kỹ năng nếu giữ được tinh thần thể thao.",
        reversed: "Tránh né đối đầu, hoặc cuộc chiến đã kiệt sức. Hãy chọn trận đáng đánh.",
      },
      6: {
        keywords: ["chiến thắng", "công nhận", "tiến lên"],
        upright: "Bạn trở về trong tiếng vỗ tay. Thành quả được nhìn thấy, và vị thế của bạn được xác nhận.",
        reversed: "Chiến thắng bị trì hoãn, hoặc danh tiếng đến kèm áp lực. Hãy giữ khiêm nhường.",
      },
      7: {
        keywords: ["phòng thủ", "kiên định", "lợi thế"],
        upright: "Bạn đang giữ vị trí cao. Hãy đứng vững trước những lời thách thức từ phía dưới.",
        reversed: "Mệt vì phải chống đỡ mãi, hoặc cảm thấy bị áp đảo. Cần chọn trận và bảo toàn sức.",
      },
      8: {
        keywords: ["tốc độ", "tin tức", "chuyển động"],
        upright: "Tin tức đến nhanh như điện tín. Mọi việc tăng tốc; hãy sẵn sàng hành động.",
        reversed: "Trì hoãn, hiểu lầm, hoặc năng lượng bị phân tán. Cần làm chậm lại để thông điệp rõ hơn.",
      },
      9: {
        keywords: ["bền bỉ", "cảnh giác", "gần đích"],
        upright: "Bạn đã đi gần hết chặng đường, dù còn vết thương. Hãy giữ vững thêm một nhịp nữa.",
        reversed: "Kiệt sức, đa nghi, hoặc phòng thủ quá mức. Cần nghỉ ngơi trước khi đi tiếp.",
      },
      10: {
        keywords: ["gánh nặng", "trách nhiệm", "quá tải"],
        upright: "Bạn đang ôm quá nhiều việc như bó củi trên lưng. Thành công có, nhưng sức đã gần cạn.",
        reversed: "Buông bớt gánh, ủy thác, hoặc nhận ra trách nhiệm không phải của riêng mình.",
      },
      page: {
        keywords: ["tin vui", "học hỏi", "nhiệt huyết"],
        upright: "Một người đưa tin mang đến ý tưởng mới. Hãy giữ sự tò mò và dám thử.",
        reversed: "Tin đồn, thiếu chín chắn, hoặc nhiệt huyết chưa có hướng. Cần học thêm trước khi loan báo.",
      },
      knight: {
        keywords: ["xông pha", "đam mê", "hành động"],
        upright: "Năng lượng lao về phía trước như kỵ sĩ rời cổng thành. Hãy hành động, nhưng đừng đốt cháy cầu.",
        reversed: "Nóng vội, bốc đồng, hoặc đam mê tắt giữa đường. Cần định hướng lại ngọn lửa.",
      },
      queen: {
        keywords: ["tự tin", "ấm áp", "lãnh đạo"],
        upright: "Người phụ nữ của lửa: tự tin, hào phóng và biết truyền cảm hứng. Hãy đứng trong ánh sáng của mình.",
        reversed: "Ghen tị, đòi hỏi, hoặc đánh mất sự ấm áp vốn có. Hãy trở lại với lòng tự trọng.",
      },
      king: {
        keywords: ["tầm nhìn", "doanh nhân", "quyết đoán"],
        upright: "Người chủ trì có tầm nhìn xa và dám quyết. Hãy lãnh đạo bằng cảm hứng và trách nhiệm.",
        reversed: "Độc đoán, nóng tính, hoặc tầm nhìn không đi cùng hành động. Cần lắng nghe hơn.",
      },
    },
    cups: {
      ace: {
        keywords: ["mở lòng", "tình cảm", "khởi đầu cảm xúc"],
        upright: "Một dòng cảm xúc mới tràn đầy như tách trà được rót lần đầu. Hãy đón nhận sự dịu dàng.",
        reversed: "Khép lòng, cảm xúc bị kìm, hoặc tình cảm chưa được đáp lại. Cần chăm sóc trái tim trước.",
      },
      2: {
        keywords: ["đôi lứa", "hòa hợp", "kết nối"],
        upright: "Hai người nâng chén với nhau. Sự gắn kết, hợp tác hoặc tình bạn đang ở thế đẹp.",
        reversed: "Lệch nhịp, hiểu lầm, hoặc một mối quan hệ mất cân bằng. Cần nói chuyện thật lòng.",
      },
      3: {
        keywords: ["bạn bè", "ăn mừng", "cộng đồng"],
        upright: "Bạn bè quây quần, nâng ly vì một niềm vui chung. Hãy để cộng đồng nâng bạn lên.",
        reversed: "Tiệc tùng quá đà, lời đồn, hoặc cảm giác lạc lõng giữa đám đông. Cần chọn người thật sự gần.",
      },
      4: {
        keywords: ["chán nản", "suy tư", "bỏ lỡ"],
        upright: "Bạn ngồi nhìn ba chiếc cốc mà không thấy chiếc thứ tư đang được trao. Hãy ngẩng lên khỏi sự thờ ơ.",
        reversed: "Tỉnh dậy khỏi sự chán chường, sẵn sàng đón cơ hội mới. Đã đến lúc đứng dậy.",
      },
      5: {
        keywords: ["mất mát", "tiếc nuối", "buồn"],
        upright: "Ba chiếc cốc đổ, hai chiếc còn lại phía sau. Hãy khóc điều đã mất, rồi quay lại nhìn phần còn giữ được.",
        reversed: "Bắt đầu chấp nhận, tha thứ, và bước ra khỏi tiếc nuối. Vết thương đang khép.",
      },
      6: {
        keywords: ["ký ức", "tuổi thơ", "cho đi"],
        upright: "Hương vị cũ trở về: một người xưa, một ngôi nhà, một món quà chân thành. Quá khứ đang an ủi hiện tại.",
        reversed: "Mắc kẹt trong hoài niệm, hoặc quá khứ chưa được khép lại. Hãy sống ở hiện tại nhiều hơn.",
      },
      7: {
        keywords: ["ảo tưởng", "lựa chọn", "mơ mộng"],
        upright: "Nhiều chiếc cốc hiện ra trong mây: danh vọng, tình yêu, của cải. Hãy phân biệt mơ ước với điều có thật.",
        reversed: "Ảo tưởng tan, lựa chọn trở nên rõ. Bạn sẵn sàng chọn một con đường thay vì tất cả.",
      },
      8: {
        keywords: ["rời bỏ", "tìm kiếm", "bước đi"],
        upright: "Bạn quay lưng với những gì từng đủ đầy để tìm ý nghĩa sâu hơn. Cuộc ra đi này là cần thiết.",
        reversed: "Sợ rời đi, hoặc lang thang mà chưa biết mình tìm gì. Cần một lý do rõ ràng hơn.",
      },
      9: {
        keywords: ["mãn nguyện", "ước muốn", "đủ đầy"],
        upright: "Điều ước đang thành. Hãy thưởng thức sự đủ đầy mà không vội đòi thêm.",
        reversed: "Ham muốn chưa được thỏa, hoặc sự mãn nguyện chỉ ở bề mặt. Cần nhìn lại điều thật sự làm mình vui.",
      },
      10: {
        keywords: ["hạnh phúc gia đình", "hòa hợp", "viên mãn"],
        upright: "Cầu vồng trên mái nhà: tình cảm, gia đình và sự thuộc về đang ở thế đẹp.",
        reversed: "Hình ảnh gia đình lý tưởng bị nứt, hoặc hạnh phúc bị kỳ vọng quá mức. Cần chữa lành từ bên trong nhà.",
      },
      page: {
        keywords: ["tin tình cảm", "nhạy cảm", "trực giác"],
        upright: "Một thông điệp của trái tim đến gần. Hãy đón nhận với sự dịu dàng và tò mò.",
        reversed: "Cảm xúc non nớt, dễ tổn thương, hoặc tin đồn tình cảm. Cần giữ ranh giới.",
      },
      knight: {
        keywords: ["lãng mạn", "lời mời", "theo đuổi"],
        upright: "Người mang lời mời đến: một cuộc hẹn, một lời tỏ tình, hoặc một đề nghị từ trái tim.",
        reversed: "Lãng mạn hời hợt, thất hứa, hoặc cảm xúc lên xuống thất thường. Hãy nhìn hành động hơn lời nói.",
      },
      queen: {
        keywords: ["thấu cảm", "trực giác", "chăm sóc"],
        upright: "Người phụ nữ của nước: lắng nghe sâu, chữa lành và giữ không gian an toàn cho cảm xúc.",
        reversed: "Quá nhạy cảm, hy sinh bản thân, hoặc cảm xúc lấn át lý trí. Cần bảo vệ năng lượng của mình.",
      },
      king: {
        keywords: ["điềm tĩnh", "trưởng thành cảm xúc", "từ bi"],
        upright: "Người giữ được trái tim ấm mà đầu óc vẫn sáng. Hãy dẫn dắt bằng sự thấu hiểu.",
        reversed: "Cảm xúc bị kìm nén, thao túng, hoặc lạnh lùng dưới vẻ lịch thiệp. Cần thành thật hơn với lòng mình.",
      },
    },
    swords: {
      ace: {
        keywords: ["sự thật", "rõ ràng", "đột phá"],
        upright: "Một ý nghĩ sắc như lưỡi kiếm vừa được rút. Sự thật cắt qua sương mù.",
        reversed: "Sự thật bị bóp méo, lời nói gây thương, hoặc tư duy rối. Cần làm rõ trước khi kết luận.",
      },
      2: {
        keywords: ["bế tắc", "lưỡng lự", "đình chiến"],
        upright: "Bạn bịt mắt, hai lưỡi kiếm bắt chéo. Quyết định đang bị treo vì chưa muốn nhìn hết sự thật.",
        reversed: "Bế tắc bắt đầu vỡ. Thông tin mới buộc bạn phải chọn.",
      },
      3: {
        keywords: ["đau lòng", "chia ly", "sự thật đau"],
        upright: "Một sự thật làm tim đau. Hãy để nỗi buồn được gọi tên, rồi mới tìm cách lành.",
        reversed: "Vết thương đang lành, hoặc nỗi đau bị giữ quá lâu. Đã đến lúc rút lưỡi kiếm ra khỏi tim.",
      },
      4: {
        keywords: ["nghỉ ngơi", "hồi phục", "tĩnh lặng"],
        upright: "Rút lui vào phòng yên tĩnh. Trí óc cần ngủ để hồi lại sau trận chiến.",
        reversed: "Nghỉ ngơi bị cắt ngang, hoặc bạn nằm mãi mà không hồi phục. Cần một sự tĩnh lặng thật sự.",
      },
      5: {
        keywords: ["xung đột", "thắng cay", "tổn thương"],
        upright: "Một cuộc thắng để lại người ở lại nhặt kiếm. Hãy hỏi: chiến thắng này có đáng không?",
        reversed: "Muốn giảng hòa, hoặc tiếp tục mang hận. Cần chọn giữa sĩ diện và bình yên.",
      },
      6: {
        keywords: ["chuyển tiếp", "rời vùng sóng", "hồi phục"],
        upright: "Con thuyền đưa bạn khỏi mặt nước động. Hành trình này chậm nhưng đang đưa bạn tới chỗ yên hơn.",
        reversed: "Khó rời hoàn cảnh cũ, hoặc hành trình bị trì hoãn. Hãy mang theo hành lý cần thiết và đi tiếp.",
      },
      7: {
        keywords: ["mưu mẹo", "lén lút", "chiến lược"],
        upright: "Có người đang hành động trong bóng tối, hoặc chính bạn đang chọn đường vòng. Hãy kiểm tra động cơ.",
        reversed: "Bí mật bị lộ, hoặc bạn thôi dùng mưu mẹo. Sự thẳng thắn sẽ nhẹ hơn.",
      },
      8: {
        keywords: ["mắc kẹt", "tự giới hạn", "sợ hãi"],
        upright: "Những sợi dây quanh người phần lớn do tâm trí tự buộc. Lối ra gần hơn bạn nghĩ.",
        reversed: "Bạn bắt đầu tháo dây. Nhận ra nỗi sợ là bước đầu để bước ra.",
      },
      9: {
        keywords: ["lo âu", "mất ngủ", "ám ảnh"],
        upright: "Đêm dài với những ý nghĩ sắc. Nỗi lo thường lớn hơn sự việc thật.",
        reversed: "Lo âu dịu dần, hoặc bạn sẵn sàng tìm người để nói. Đừng giữ bóng tối một mình.",
      },
      10: {
        keywords: ["kết thúc đau", "chạm đáy", "buông"],
        upright: "Một chu kỳ trí óc hoặc xung đột đã đi đến tận cùng. Đáy cũng là nơi để đứng dậy.",
        reversed: "Hồi phục sau đổ vỡ, hoặc từ chối chấp nhận kết thúc. Hãy để điều đã xong được xong.",
      },
      page: {
        keywords: ["tò mò", "tin tức", "quan sát"],
        upright: "Một trí óc trẻ đang thu thập tin tức. Hãy hỏi, học, và giữ sự tỉnh táo.",
        reversed: "Nói trước nghĩ sau, soi mói, hoặc tin chưa kiểm chứng. Cần chậm lại với lời nói.",
      },
      knight: {
        keywords: ["xông vào", "tranh luận", "quyết liệt"],
        upright: "Ý chí lao tới như kỵ sĩ rút kiếm. Hãy bảo vệ sự thật, nhưng đừng chém cả người vô can.",
        reversed: "Hung hăng, hấp tấp, hoặc lời nói thành vũ khí. Cần kìm cương.",
      },
      queen: {
        keywords: ["sắc sảo", "độc lập", "ranh giới"],
        upright: "Người phụ nữ của khí: nhìn rõ, nói thẳng và giữ ranh giới. Sự trung thực của bà là món quà.",
        reversed: "Lạnh lùng, cay nghiệt, hoặc dùng trí tuệ để phòng thủ quá mức. Cần mềm lại mà vẫn rõ.",
      },
      king: {
        keywords: ["lý trí", "công minh", "quyền uy trí tuệ"],
        upright: "Người phán xét bằng luật và lý lẽ. Hãy quyết định bằng sự rõ ràng và công bằng.",
        reversed: "Lạm quyền trí tuệ, cứng nhắc, hoặc thao túng bằng lời. Cần nhớ rằng sự thật cũng cần lòng nhân.",
      },
    },
    pentacles: {
      ace: {
        keywords: ["cơ hội vật chất", "hạt giống", "thịnh vượng"],
        upright: "Một hạt giống của cải hoặc sức khỏe được đặt vào tay bạn. Hãy trồng nó bằng việc làm đều đặn.",
        reversed: "Cơ hội bị bỏ lỡ, hoặc nền tảng tài chính chưa vững. Cần bắt đầu từ việc nhỏ.",
      },
      2: {
        keywords: ["cân đối", "xoay xở", "linh hoạt"],
        upright: "Bạn đang tung hứng nhiều việc: tiền bạc, thời gian, trách nhiệm. Giữ nhịp là chìa khóa.",
        reversed: "Mất cân đối, quá tải, hoặc chi tiêu thiếu kiểm soát. Cần sắp lại ưu tiên.",
      },
      3: {
        keywords: ["tay nghề", "hợp tác", "xây dựng"],
        upright: "Công việc được làm cùng người khác, như thợ đá trong nhà thờ. Tay nghề được công nhận.",
        reversed: "Làm việc thiếu phối hợp, hoặc chất lượng bị xem nhẹ. Cần trở lại với sự tỉ mỉ.",
      },
      4: {
        keywords: ["giữ của", "an toàn", "kiểm soát"],
        upright: "Bạn ôm chặt đồng tiền vì sợ mất. An toàn là cần, nhưng nắm quá chặt sẽ không còn chỗ cho dòng chảy.",
        reversed: "Buông bớt sự kiểm soát, hoặc ngược lại đang tiêu pha thiếu giữ gìn. Hãy tìm mức vừa.",
      },
      5: {
        keywords: ["thiếu thốn", "bị bỏ lại", "khó khăn"],
        upright: "Tuyết ngoài cửa sổ nhà thờ: cảm giác thiếu thốn hoặc bị đứng ngoài vòng ấm. Hãy tìm sự giúp đỡ đang gần.",
        reversed: "Khó khăn đang qua, hoặc bạn sẵn sàng nhận hỗ trợ. Đừng chịu đựng trong im lặng.",
      },
      6: {
        keywords: ["cho và nhận", "hảo tâm", "cân bằng"],
        upright: "Của cải lưu thông: người có chia cho người cần. Hãy cho đi hoặc nhận lấy với lòng biết ơn.",
        reversed: "Cho đi kèm điều kiện, nợ ân tình, hoặc mất cân bằng quyền lực. Cần sự công bằng trong trao đổi.",
      },
      7: {
        keywords: ["kiên nhẫn", "đầu tư", "chờ mùa"],
        upright: "Bạn đứng nhìn vườn cây chưa chín. Công sức đã gieo; hãy kiên nhẫn với mùa thu hoạch.",
        reversed: "Nóng vội, chán nản, hoặc đầu tư chưa đúng chỗ. Cần xem lại đất mình đang trồng.",
      },
      8: {
        keywords: ["học nghề", "chăm chỉ", "trau dồi"],
        upright: "Người thợ ngồi bên bàn, mài từng đồng xu. Sự thành thạo đến từ việc lặp lại có ý thức.",
        reversed: "Làm việc máy móc, thiếu tâm, hoặc học mà không tiến. Cần tìm lại niềm vui trong tay nghề.",
      },
      9: {
        keywords: ["tự chủ", "sung túc", "vườn riêng"],
        upright: "Bạn đứng trong khu vườn mình đã gây dựng. Sự độc lập và vẻ đẹp chín muồi đang thuộc về bạn.",
        reversed: "Phụ thuộc tài chính, hoặc sung túc mà cô đơn. Cần chia sẻ thành quả với đời sống tình cảm.",
      },
      10: {
        keywords: ["gia sản", "dòng họ", "bền vững"],
        upright: "Của cải và truyền thống đi qua nhiều thế hệ. Ngôi nhà, sự nghiệp hoặc dòng tộc đang ở thế vững lâu dài.",
        reversed: "Xung đột thừa kế, nền tảng gia đình lung lay, hoặc giàu mà thiếu gắn kết. Cần chăm phần gốc rễ.",
      },
      page: {
        keywords: ["học hỏi", "tin tài chính", "khởi sự nhỏ"],
        upright: "Một cơ hội học nghề hoặc tin tức về tiền bạc đến gần. Hãy bắt đầu với sự chăm chỉ.",
        reversed: "Thiếu thực tế, trì hoãn học hỏi, hoặc tin tài chính chưa chắc. Cần kiểm chứng.",
      },
      knight: {
        keywords: ["chậm mà chắc", "trách nhiệm", "bền bỉ"],
        upright: "Người kỵ sĩ đi chậm nhưng không dừng. Sự đáng tin cậy đang đưa bạn tới đích.",
        reversed: "Trì trệ, bảo thủ, hoặc làm việc mà thiếu tiến triển. Cần một nhịp mới mà vẫn giữ sự chắc chắn.",
      },
      queen: {
        keywords: ["nuôi dưỡng", "thực tế", "ấm no"],
        upright: "Người phụ nữ của đất: biết lo cho nhà, cho thân thể và cho những gì hữu hình. Hãy chăm sóc đời sống thường ngày.",
        reversed: "Lo lắng vật chất quá mức, hoặc bỏ bê chính mình vì chăm người khác. Cần nuôi dưỡng lại bản thân.",
      },
      king: {
        keywords: ["thịnh vượng", "ổn định", "bảo trợ"],
        upright: "Người chủ của đất đai và sự nghiệp: vững vàng, hào phóng và biết giữ chữ tín.",
        reversed: "Ham của, cứng nhắc, hoặc thành công mà thiếu đạo đức. Cần nhớ của cải là để phụng sự đời sống.",
      },
    },
  };

  const cards = major.map((card) => ({
    ...card,
    arcana: "major",
    suit: null,
    suitVi: "Ẩn chính",
  }));

  for (const suit of suits) {
    for (const rank of ranks) {
      const meaning = minorMeanings[suit.id][rank.id];
      const title = `${rank.name} of ${suit.name}`;
      const titleVi = `${rank.nameVi} ${suit.nameVi}`;
      cards.push({
        id: `${suit.id}-${rank.id}`,
        number: rank.rank,
        roman: rank.court ? rank.name[0] : String(rank.rank === 1 ? "A" : rank.rank),
        name: title,
        nameVi: titleVi,
        victorian: rank.court
          ? `${rank.victorian} of ${suit.victorian}`
          : `${rank.name} of ${suit.victorian}`,
        victorianVi: rank.court
          ? `${rank.victorianVi} ${suit.victorianVi}`
          : `${rank.nameVi} ${suit.nameVi}`,
        keywords: meaning.keywords,
        upright: meaning.upright,
        reversed: meaning.reversed,
        scene: suit.id,
        arcana: "minor",
        suit: suit.id,
        suitVi: suit.nameVi,
        suitName: suit.name,
        element: suit.element,
        rank: rank.id,
        rankName: rank.name,
        rankVi: rank.nameVi,
        court: rank.court,
        pip: rank.court ? null : rank.rank,
      });
    }
  }

  const spreads = [
    {
      id: "one",
      name: "Một lá",
      nameEn: "Daily Draw",
      count: 1,
      positions: [{ id: "today", label: "Thông điệp", hint: "Năng lượng chính của lúc này" }],
    },
    {
      id: "three",
      name: "Ba lá",
      nameEn: "Past · Present · Future",
      count: 3,
      positions: [
        { id: "past", label: "Quá khứ", hint: "Điều đã dẫn bạn tới đây" },
        { id: "present", label: "Hiện tại", hint: "Năng lượng đang diễn ra" },
        { id: "future", label: "Tương lai", hint: "Hướng đang mở ra" },
      ],
    },
    {
      id: "cross",
      name: "Thập tự",
      nameEn: "Victorian Cross",
      count: 5,
      positions: [
        { id: "heart", label: "Trái tim", hint: "Cốt lõi câu hỏi" },
        { id: "challenge", label: "Thử thách", hint: "Điều đang chắn lối" },
        { id: "root", label: "Gốc rễ", hint: "Nền tảng bên dưới" },
        { id: "crown", label: "Vương miện", hint: "Điều có thể đạt tới" },
        { id: "outcome", label: "Kết cục", hint: "Hướng đi nếu giữ nhịp hiện tại" },
      ],
    },
  ];

  return { cards, suits, spreads, majorCount: 22, total: 78 };
})();
