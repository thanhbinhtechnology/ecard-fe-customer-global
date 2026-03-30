import {
  ETemplateComponentFieldType,
  ETemplateComponentType,
  ETemplateId,
} from "@/enums/template.enum";
import type { ITemplateComponent } from "@/types/template.interface";
import {
  DEFAULT_MUSIC_ICON_URL,
  MUSIC_ICON_OPTIONS,
} from "@/components/templates/iconmusic";

export { DEFAULT_MUSIC_ICON_URL, MUSIC_ICON_OPTIONS };
export const TEMPLATE_MUSIC_ICONS = MUSIC_ICON_OPTIONS;

export const TEMPLATE_COMPONENTS: Record<
  ETemplateComponentType,
  ITemplateComponent[]
> = {
  [ETemplateComponentType.BANNER]: [
    {
      id: ETemplateId.BANNER_001,
      name: "Bìa cổ điển",
      description: "Tên đôi uyên ương hiển thị lớn trên nền ảnh, phong cách sang trọng",
      image: "",
      import: () => import("@/components/templates/banners/Banner001"),
      defaultProps: {
        imageUrl:
          "https://res.cloudinary.com/denx0k0rk/image/upload/v1766411688/2G4A5661_zwbrad.jpg",
        groomName: "Chú rể",
        brideName: "Cô dâu",
      },
      form: {
        groomName: {
          label: "Tên số 1",
          type: ETemplateComponentFieldType.TEXT,
          required: true,
        },
        brideName: {
          label: "Tên số 2",
          type: ETemplateComponentFieldType.TEXT,
          required: true,
        },
        imageUrl: {
          label: "Ảnh nền",
          type: ETemplateComponentFieldType.IMAGE,
          required: true,
        },
        weddingDate: {
          label: "Ngày cưới",
          type: ETemplateComponentFieldType.DATE,
          required: true,
        },
      },
    },
    {
      id: ETemplateId.BANNER_002,
      name: "Bìa trang trọng",
      description: "Dòng chữ \"We're getting married\" kèm tên và ngày cưới, phong cách trang nhã",
      image: "",
      import: () => import("@/components/templates/banners/Banner002"),
      defaultProps: {
        imageUrl:
          "https://res.cloudinary.com/denx0k0rk/image/upload/v1765121975/24072764848785583247_u1u2ru.jpg",
        groomName: "Chú rể",
        brideName: "Cô dâu",
        weddingDate: "01/01/2026",
      },
      form: {
        groomName: {
          label: "Tên số 1",
          type: ETemplateComponentFieldType.TEXT,
          required: true,
        },
        brideName: {
          label: "Tên số 2",
          type: ETemplateComponentFieldType.TEXT,
          required: true,
        },
        imageUrl: {
          label: "Ảnh nền",
          type: ETemplateComponentFieldType.IMAGE,
          required: true,
        },
        weddingDate: {
          label: "Ngày cưới",
          type: ETemplateComponentFieldType.DATE,
          required: true,
        },
      },
    },
    {
      id: ETemplateId.BANNER_003,
      name: "Bìa viết tay",
      description: "Tên đôi uyên ương với font chữ viết tay nghệ thuật, lãng mạn",
      image: "",
      import: () => import("@/components/templates/banners/Banner003"),
      defaultProps: {
        imageUrl: "https://res.cloudinary.com/denx0k0rk/image/upload/v1761844092/28255303788798625798_honpri.jpg",
        groomName: "Chú rể",
        brideName: "Cô dâu",
        weddingDate: "01/01/2026",
      },
      form: {
        groomName: {
          label: "Tên số 1",
          type: ETemplateComponentFieldType.TEXT,
          required: true,
        },
        brideName: {
          label: "Tên số 2",
          type: ETemplateComponentFieldType.TEXT,
          required: true,
        },
        imageUrl: {
          label: "Ảnh nền",
          type: ETemplateComponentFieldType.IMAGE,
        },
        weddingDate: {
          label: "Ngày cưới",
          type: ETemplateComponentFieldType.DATE,
          required: true,
        },
      },
    },
    {
      id: ETemplateId.BANNER_004,
      name: "Bìa thư pháp",
      description: "Dòng chữ \"We get married!\" phong cách thư pháp kèm tên viết hoa trang trọng",
      image: "",
      import: () => import("@/components/templates/banners/Banner004"),
      defaultProps: {
        imageUrl:
          "https://res.cloudinary.com/denx0k0rk/image/upload/v1766409280/417240430476916539113_rxzuvb.jpg",
        groomName: "Chú rể",
        brideName: "Cô dâu",
      },
      form: {
        groomName: {
          label: "Tên số 1",
          type: ETemplateComponentFieldType.TEXT,
          required: true,
        },
        brideName: {
          label: "Tên số 2",
          type: ETemplateComponentFieldType.TEXT,
          required: true,
        },
        imageUrl: {
          label: "Ảnh nền",
          type: ETemplateComponentFieldType.IMAGE,
          required: true,
        },
        weddingDate: {
          label: "Ngày cưới",
          type: ETemplateComponentFieldType.DATE,
          required: true,
        },
      },
    },
  ],
  [ETemplateComponentType.ALBUM]: [
    {
      id: ETemplateId.ALBUM_001,
      name: "Bộ sưu tập ảnh",
      description: "Hiển thị nhiều ảnh kỷ niệm theo bố cục lưới đẹp mắt",
      image: "",
      import: () => import("@/components/templates/ablums/Ablum001"),
      defaultProps: {
        images: [
          "https://res.cloudinary.com/denx0k0rk/image/upload/v1766410610/NVT02797_edit_b4hjtb.jpg",
          "https://res.cloudinary.com/denx0k0rk/image/upload/v1766411688/2G4A5661_zwbrad.jpg",
          "https://res.cloudinary.com/denx0k0rk/image/upload/v1766409783/a_7_hlxabv.jpg",
          "https://res.cloudinary.com/denx0k0rk/image/upload/v1766409747/NVT02995_qbmyfh.jpg",
          "https://res.cloudinary.com/denx0k0rk/image/upload/v1766409774/a_23_b95m1n.jpg",
          "https://res.cloudinary.com/denx0k0rk/image/upload/v1766409783/NVT03440_cd5kkf.jpg",
          "https://res.cloudinary.com/denx0k0rk/image/upload/v1766410601/NVT03282_edit_klzwxo.jpg",
          "https://res.cloudinary.com/denx0k0rk/image/upload/v1766410598/NVT03165_edit_aasxps.jpg",
          "https://res.cloudinary.com/denx0k0rk/image/upload/v1765121975/24072764848785583247_u1u2ru.jpg",
          "https://res.cloudinary.com/denx0k0rk/image/upload/v1761844092/28255303788798625798_honpri.jpg",
          
        ],
      },
      form: {
        images: {
          label: "Ảnh trong bộ sưu tập",
          type: ETemplateComponentFieldType.IMAGES,
          required: true,
        },
      },
    },
    {
      id: ETemplateId.ALBUM_002,
      name: "Album phim ảnh",
      description: "Phong cách phim cổ điển với ảnh polaroid, carousel và lightbox xem ảnh lớn",
      image: "",
      import: () => import("@/components/templates/ablums/Ablum002"),
      defaultProps: {
        images: [
          "https://res.cloudinary.com/denx0k0rk/image/upload/v1766410610/NVT02797_edit_b4hjtb.jpg",
          "https://res.cloudinary.com/denx0k0rk/image/upload/v1766411688/2G4A5661_zwbrad.jpg",
          "https://res.cloudinary.com/denx0k0rk/image/upload/v1766409774/a_23_b95m1n.jpg",
          "https://res.cloudinary.com/denx0k0rk/image/upload/v1766409783/a_7_hlxabv.jpg",
          "https://res.cloudinary.com/denx0k0rk/image/upload/v1766409783/NVT03440_cd5kkf.jpg",
          "https://res.cloudinary.com/denx0k0rk/image/upload/v1766409747/NVT02995_qbmyfh.jpg",
        ],
        groomName: "Chú rể",
        brideName: "Cô dâu",
      },
      form: {
        images: {
          label: "Ảnh trong bộ sưu tập",
          type: ETemplateComponentFieldType.IMAGES,
          required: true,
        },
        groomName: {
          label: "Tên số 1",
          type: ETemplateComponentFieldType.TEXT,
        },
        brideName: {
          label: "Tên số 2",
          type: ETemplateComponentFieldType.TEXT,
        },
      },
    },
    {
      id: ETemplateId.ALBUM_003,
      name: "Album lưới sáng tạo",
      description: "Bố cục lưới bất đối xứng với ô tiêu đề \"Album Chúng Mình\" nổi bật",
      image: "",
      import: () => import("@/components/templates/ablums/Ablum003"),
      defaultProps: {
        images: [
          "https://res.cloudinary.com/denx0k0rk/image/upload/v1766410610/NVT02797_edit_b4hjtb.jpg",
          "https://res.cloudinary.com/denx0k0rk/image/upload/v1766411688/2G4A5661_zwbrad.jpg",
          "https://res.cloudinary.com/denx0k0rk/image/upload/v1766409774/a_23_b95m1n.jpg",
          "https://res.cloudinary.com/denx0k0rk/image/upload/v1766409783/a_7_hlxabv.jpg",
          "https://res.cloudinary.com/denx0k0rk/image/upload/v1766409783/NVT03440_cd5kkf.jpg",
          "https://res.cloudinary.com/denx0k0rk/image/upload/v1766409747/NVT02995_qbmyfh.jpg",
          "https://res.cloudinary.com/denx0k0rk/image/upload/v1766410601/NVT03282_edit_klzwxo.jpg",
        ],
      },
      form: {
        images: {
          label: "Ảnh trong bộ sưu tập",
          type: ETemplateComponentFieldType.IMAGES,
          required: true,
        },
      },
    },
    {
      id: ETemplateId.ALBUM_004,
      name: "Album chương đẹp",
      description: "Ảnh lớn với 4 ảnh nhỏ dọc bên phải, chữ \"Beautiful chapter\" và slider với thumbnail",
      image: "",
      import: () => import("@/components/templates/ablums/Ablum004"),
      defaultProps: {
        images: [
          "https://res.cloudinary.com/denx0k0rk/image/upload/v1766410610/NVT02797_edit_b4hjtb.jpg",
          "https://res.cloudinary.com/denx0k0rk/image/upload/v1766411688/2G4A5661_zwbrad.jpg",
          "https://res.cloudinary.com/denx0k0rk/image/upload/v1766409774/a_23_b95m1n.jpg",
          "https://res.cloudinary.com/denx0k0rk/image/upload/v1766409783/a_7_hlxabv.jpg",
          "https://res.cloudinary.com/denx0k0rk/image/upload/v1766409783/NVT03440_cd5kkf.jpg",
          "https://res.cloudinary.com/denx0k0rk/image/upload/v1766409747/NVT02995_qbmyfh.jpg",
          "https://res.cloudinary.com/denx0k0rk/image/upload/v1766410601/NVT03282_edit_klzwxo.jpg",
          "https://res.cloudinary.com/denx0k0rk/image/upload/v1766410598/NVT03165_edit_aasxps.jpg",
        ],
      },
      form: {
        images: {
          label: "Ảnh trong bộ sưu tập",
          type: ETemplateComponentFieldType.IMAGES,
          required: true,
        },
      },
    },
  ],
  [ETemplateComponentType.THANKS]: [
    {
      id: ETemplateId.THANKS_001,
      name: "Lời cảm ơn",
      description: "Trang cảm ơn khách mời với ảnh nền, lời nhắn nhủ và chỉnh độ mờ ảnh",
      image: "",
      import: () => import("@/components/templates/thanks/Thanks001"),
      defaultProps: {
        imageUrl:
          "https://res.cloudinary.com/denx0k0rk/image/upload/v1766410610/NVT02797_edit_b4hjtb.jpg",
        message: "Cảm ơn bạn đã dành tình cảm cho chúng mình! Sự hiện diện của bạn chính là món quà ý nghĩa nhất, và chúng mình vô cùng trân quý khi được cùng bạn chia sẻ niềm hạnh phúc trong ngày trọng đại này.",
        thankYouText: "Thank you!",
        overlayOpacity: 50,
      },
      form: {
        imageUrl: {
          label: "Ảnh nền",
          type: ETemplateComponentFieldType.IMAGE,
          required: true,
        },
        message: {
          label: "Lời nhắn",
          type: ETemplateComponentFieldType.TEXTAREA,
        },
        thankYouText: {
          label: "Dòng cảm ơn",
          type: ETemplateComponentFieldType.TEXT,
        },
        overlayOpacity: {
          label: "Độ mờ ảnh nền (0-100)",
          type: ETemplateComponentFieldType.NUMBER,
        },
      },
    },
  ],
  [ETemplateComponentType.MUSIC_ICON]: [
    {
      id: ETemplateId.MUSIC_ICON_001,
      name: "Nút nhạc tròn",
      description: "Nút bật/tắt nhạc nền dạng tròn nổi góc màn hình",
      image: "/assets/icons/music-icon-01.svg",
      import: () => import("@/components/templates/iconmusic/MusicIcon001"),
      defaultProps: {},
    },
    {
      id: ETemplateId.MUSIC_ICON_002,
      name: "Nút nhạc vinyl",
      description: "Nút nhạc hình đĩa vinyl xoay, phong cách retro",
      image: "/assets/icons/music-icon-02.svg",
      import: () => import("@/components/templates/iconmusic/MusicIcon002"),
      defaultProps: {},
    },
    {
      id: ETemplateId.MUSIC_ICON_003,
      name: "Nút nhạc nốt nhạc",
      description: "Nút nhạc hình nốt nhạc, nhỏ gọn",
      image: "/assets/icons/music-icon-03.svg",
      import: () => import("@/components/templates/iconmusic/MusicIcon003"),
      defaultProps: {},
    },
    {
      id: ETemplateId.MUSIC_ICON_004,
      name: "Nút nhạc sóng âm",
      description: "Nút nhạc hiệu ứng sóng âm thanh",
      image: "/assets/icons/music-icon-04.svg",
      import: () => import("@/components/templates/iconmusic/MusicIcon004"),
      defaultProps: {},
    },
    {
      id: ETemplateId.MUSIC_ICON_005,
      name: "Nút nhạc trái tim",
      description: "Nút nhạc kết hợp hình trái tim",
      image: "/assets/icons/music-icon-05.svg",
      import: () => import("@/components/templates/iconmusic/MusicIcon005"),
      defaultProps: {},
    },
    {
      id: ETemplateId.MUSIC_ICON_006,
      name: "Nút nhạc tối giản",
      description: "Nút nhạc phong cách tối giản, thanh lịch",
      image: "/assets/icons/music-icon-06.svg",
      import: () => import("@/components/templates/iconmusic/MusicIcon006"),
      defaultProps: {},
    },
  ],
  [ETemplateComponentType.FORM_SUBMIT]: [
    {
      id: ETemplateId.FORM_SUBMIT_001,
      name: "Xác nhận tham dự",
      description: "Form để khách mời xác nhận tham dự, gửi lời chúc và thông tin đi kèm",
      image: "",
      import: () => import("@/components/templates/formsubmits/form001"),
      defaultProps: {
        title: "Xác nhận tham dự",
        introText: "Hãy xác nhận sự có mặt của bạn để chúng mình chuẩn bị đón tiếp một cách chu đáo nhất. Trân trọng!",
        submitButtonLabel: "Gửi xác nhận",
        namePlaceholder: "Tên của bạn",
        joinPlaceholder: "Bạn sẽ đến chứ?",
        placePlaceholder: "Bạn sẽ đến đâu?",
        countPlaceholder: "Số lượng tham dự",
        personPlaceholder: "Người đi cùng",
        messagePlaceholder: "Lời nhắn",
        successMessage: "Đã gửi xác nhận thành công! Cảm ơn bạn.",
        customerBsId: "",
        slug: "",
      },
      form: {
        title: {
          label: "Tiêu đề",
          type: ETemplateComponentFieldType.TEXT,
          required: true,
        },
        introText: {
          label: "Lời giới thiệu",
          type: ETemplateComponentFieldType.TEXTAREA,
        },
        submitButtonLabel: {
          label: "Nhãn nút gửi",
          type: ETemplateComponentFieldType.TEXT,
        },
        successMessage: {
          label: "Thông báo khi gửi thành công",
          type: ETemplateComponentFieldType.TEXT,
        },
      },
    },
  ],
};
