import { useState } from "react";
import styled from "styled-components";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

const appCategories = [
  {
    name: "Ứng dụng vận hành",
    apps: [
      {
        id: "1a2b3c4d-5e6f-7g8h-9i0j-1k2l3m4n5o6p",
        name: "Bán hàng",
        color: "#c026d3",
        icon: `<svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>`,
        description: "Quản lý quy trình bán hàng và đơn hàng của doanh nghiệp.",
        isDevelopment: false,
      },
      {
        id: "2b3c4d5e-6f7g-8h9i-0j1k-2l3m4n5o6p7q",
        name: "Sản xuất",
        color: "#ea580c",
        icon: `<svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2v10l-4.24 7.76-.89-1.56L12 13.2V2z"/><path d="M12 2v10l4.24 7.76.89-1.56L12 13.2V2z"/><circle cx="12" cy="12" r="10"/></svg>`,
        description:
          "Theo dõi và quản lý các công đoạn trong quy trình sản xuất.",
        isDevelopment: true,
      },
      {
        id: "3c4d5e6f-7g8h-9i0j-1k2l-3m4n5o6p7q8r",
        name: "Kho",
        color: "#2563eb",
        icon: `<svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg>`,
        description: "Quản lý nhập, xuất, và tồn kho hàng hóa.",
        isDevelopment: false,
      },
      {
        id: "4d5e6f7g-8h9i-0j1k-2l3m-4n5o6p7q8r9s",
        name: "Mua hàng",
        color: "#16a34a",
        icon: `<svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>`,
        description: "Tạo và quản lý các đơn đặt hàng từ nhà cung cấp.",
        isDevelopment: false,
      },
      {
        id: "5e6f7g8h-9i0j-1k2l-3m4n-5o6p7q8r9s0t",
        name: "Nhân sự",
        color: "#ea580c",
        icon: `<svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
        description: "Quản lý thông tin nhân viên, chấm công và tính lương.",
        isDevelopment: false,
      },
      {
        id: "6f7g8h9i-0j1k-2l3m-4n5o-6p7q8r9s0t1u",
        name: "Quản lý công việc",
        color: "#c026d3",
        icon: `<svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 16.1A5 5 0 0 1 5.9 20M2 12.05A9 9 0 0 1 9.95 20M2 8V6a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-6"/><path d="m16 11-4 4-2-2"/></svg>`,
        description: "Giao và theo dõi tiến độ công việc của các thành viên.",
        isDevelopment: true,
      },
    ],
  },
  // ... other categories
];

// Styled Components
const HomeRoot = styled.div`
  padding: 48px 24px;
  max-width: 1200px;
  margin: 0 auto;
  @media (max-width: 480px) {
    padding: 24px 16px;
  }
`;

const Category = styled.div`
  margin-bottom: 32px;
`;

const AppGrid = styled.div`
  --icon-size: 96px;
  --grid-gap: 24px;
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(var(--icon-size), 1fr));
  gap: var(--grid-gap);
  justify-content: start;

  @media (min-width: 768px) {
    grid-template-columns: repeat(5, 1fr);
  }

  @media (max-width: 480px) {
    --icon-size: 72px;
    grid-template-columns: repeat(2, 1fr);
  }
`;

const AppIcon = styled.div`
  position: relative; /* For positioning the tag */
  width: var(--icon-size);
  height: var(--icon-size);
  border-radius: 22px; /* macOS style */
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 32px;
  font-weight: 500;
  color: white;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
`;

const AppTag = styled(motion.div)`
  position: absolute;
  bottom: 4px;
  right: 4px;
  background-color: #f59e0b; /* Amber color */
  border-radius: 6px;
  padding: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
  cursor: help;
  svg {
    width: 14px;
    height: 14px;
    stroke: white;
  }
`;

const AppName = styled.div`
  font-size: 13px;
  text-align: center;
  max-width: var(--icon-size);
  white-space: normal;
  word-wrap: break-word;
`;

const StyledAppItem = styled(motion.a)`
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  text-decoration: none;
  color: #374151;
`;

// Components
interface AppProps {
  app: {
    id: string;
    name: string;
    color: string;
    icon: string;
    description: string;
    isDevelopment: boolean;
  };
}
const AppItem = ({ app }: AppProps) => {
  const navigate = useNavigate();
  const [isHovered, setIsHovered] = useState(false);

  const tagVariants = {
    initial: { scale: 1, x: 0, y: 0 },
    hover: { scale: 1.2, x: "6px", y: "6px" },
  };

  const handleGoToApp = () => {
    navigate(`/${app.id}`);
  };

  return (
    <StyledAppItem
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      whileHover={{ scale: 1.05 }}
      transition={{ type: "spring", stiffness: 300, damping: 15 }}
      onClick={handleGoToApp}
    >
      <AppIcon style={{ backgroundColor: app.color }}>
        {app.isDevelopment && (
          <AppTag
            title="Đang phát triển"
            variants={tagVariants}
            animate={isHovered ? "hover" : "initial"}
            transition={{ type: "spring", stiffness: 400, damping: 10 }}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2.5"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
            </svg>
          </AppTag>
        )}
        <div dangerouslySetInnerHTML={{ __html: app.icon }} />
      </AppIcon>
      <AppName>{app.name}</AppName>
    </StyledAppItem>
  );
};

export default function Home() {
  return (
    <HomeRoot>
      {appCategories.map((category) => (
        <Category key={category.name}>
          <AppGrid>
            {category.apps.map((app) => (
              <AppItem key={app.name} app={app} />
            ))}
          </AppGrid>
        </Category>
      ))}
    </HomeRoot>
  );
}
