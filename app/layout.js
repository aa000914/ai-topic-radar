import "./globals.css";

export const metadata = {
  title: "AI短视频选题雷达",
  description: "输入账号方向和热点素材，自动生成今天可拍的短视频选题",
};

export default function RootLayout({ children }) {
  return (
    <html lang="zh-CN">
      <body className="text-white antialiased">{children}</body>
    </html>
  );
}
