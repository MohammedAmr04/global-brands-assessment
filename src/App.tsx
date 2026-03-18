import "./App.css";
import { ContinueLearning } from "./components/common/continue-learning";
import { MyCoursesSection } from "./components/common/my-courses-section";
import { RecommendedSection } from "./components/common/recommended-section";
import WelcomeSection from "./components/common/welcome-section";
import Header from "./components/layout/header";
import MainLayout from "./components/layout/main-layout";

function App() {
  return (
    <>
      <Header />
      <MainLayout>
        <WelcomeSection />
        <ContinueLearning />
        <MyCoursesSection />
        <RecommendedSection />
      </MainLayout>
    </>
  );
}

export default App;
