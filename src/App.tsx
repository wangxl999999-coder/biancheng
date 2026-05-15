import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import Courses from './pages/Courses'
import CourseDetail from './pages/CourseDetail'
import ScratchEditor from './pages/ScratchEditor'
import CodeEditor from './pages/CodeEditor'
import SkillTree from './pages/SkillTree'
import Gallery from './pages/Gallery'
import WorkDetail from './pages/WorkDetail'
import PublishWork from './pages/PublishWork'

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/courses" element={<Courses />} />
        <Route path="/courses/:courseId" element={<CourseDetail />} />
        <Route path="/scratch/:taskId" element={<ScratchEditor />} />
        <Route path="/code/:taskId" element={<CodeEditor />} />
        <Route path="/skill-tree" element={<SkillTree />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/gallery/publish" element={<PublishWork />} />
        <Route path="/gallery/:workId" element={<WorkDetail />} />
      </Routes>
    </Layout>
  )
}
