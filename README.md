# Task Management System (TMS) - Frontend

A modern, high-performance task management dashboard built with Next.js 15 and Tailwind CSS 4. This application features a premium user interface with semi-transparent glassmorphism effects, dynamic animations, and a robust state management system.

## 🚀 Key Features

- **JWT Authentication**: Secure login and session management using access and refresh tokens.
- **Task Dashboard**: Comprehensive view of all tasks with real-time updates.
- **Advanced Filtering & Search**: Filter tasks by status (Todo, In Progress, Completed) and search by title/description with server-side pagination.
- **Premium Pagination UI**: Custom-built pagination component with smart truncation, Lucide icons, and sleek glassmorphism styling.
- **Responsive Design**: Fully optimized for mobile, tablet, and desktop viewing.
- **Task Management**: Create, Read, Update, and Delete tasks seamlessly via modal interfaces.

## 🛠️ Tech Stack

- **Framework**: [Next.js 15 (App Router)](https://nextjs.org/)
- **Styling**: [Tailwind CSS 4](https://tailwindcss.com/)
- **State Management**: [Redux Toolkit](https://redux-toolkit.js.org/) & [RTK Query](https://redux-toolkit.js.org/rtk-query/overview)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Forms**: React Hook Form
- **Notifications**: React Hot Toast

## 📦 Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/gritik418/task-management-system-frontend.git
   cd tms-frontend
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Configure environment variables:
   Create a `.env` file in the root directory and add:

   ```env
   NEXT_PUBLIC_API_URL=your_api_url_here
   ```

4. Run the development server:

   ```bash
   npm run dev
   ```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.
