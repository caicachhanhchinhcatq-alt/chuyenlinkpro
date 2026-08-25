// ============================================================
// FIREBASE CONFIG - Dán config lấy từ Firebase Console vào đây
// (Project settings > General > tab "Your apps" > Web app)
// File này KHÔNG lưu vào localStorage/bộ nhớ thiết bị,
// app sẽ đọc trực tiếp biến FIREBASE_CONFIG bên dưới mỗi lần mở trang.
//
// LƯU Ý BẢO MẬT: file này chứa API key ở dạng đọc được (public),
// bất kỳ ai xem "View Source" của trang cũng thấy được.
// Hãy giới hạn quyền đọc/ghi ở Firebase Console > Firestore Database > Rules,
// đừng để ở chế độ Test mode (mở hoàn toàn) quá lâu.
// ============================================================

const FIREBASE_CONFIG = {
  apiKey: "AIzaSyBeewlojYnTeGD0NUFUfRtnNXMGYLopg2s",
  authDomain: "affiliate-link-22540.firebaseapp.com",
  projectId: "affiliate-link-22540",
  storageBucket: "affiliate-link-22540.firebasestorage.app",
  messagingSenderId: "503327497373",
  appId: "1:503327497373:web:5f633d8142a99c2cf4c874"
};
