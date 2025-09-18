const listUser = [
  {
    id: 1,
    userName: "Nguyễn Văn A",
    gender: "Nam",
    dateBirth: "20/11/2023",
    address: "Thanh Xuan, Ha Noi",
  },
  {
    id: 2,
    userName: "Nguyễn Thị B",
    gender: "Nữ",
    dateBirth: "20/11/2023",
    address: "Cau Giay, Ha Noi",
  },
];

const listUserReducer = (state = listUser) => {
  return state;
};

export default listUserReducer;
