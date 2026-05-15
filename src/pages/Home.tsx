import { Link } from 'react-router-dom'
import { Play, Trophy, Users, Code2, BookOpen, ArrowRight, Star } from 'lucide-react'
import { useAppStore } from '@/store'

export default function Home() {
  const { user, courses } = useAppStore()
  const totalCourses = courses.length
  const completedTasks = courses.reduce(
    (acc, c) => acc + c.subChapters.reduce((a, s) => a + s.tasks.filter((t) => t.completed).length, 0),
    0
  )

  return (
    <div className="space-y-12">
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-blue-600 via-purple-600 to-pink-500 text-white p-8 md:p-12">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/10 rounded-full translate-y-1/2 -translate-x-1/2" />
        
        <div className="relative z-10 max-w-2xl">
          <div className="inline-flex items-center space-x-2 bg-white/20 backdrop-blur-sm rounded-full px-4 py-2 mb-6">
            <span className="text-2xl">👋</span>
            <span className="font-medium">欢迎回来，{user.name}！</span>
          </div>
          
          <h1 className="text-4xl md:text-5xl font-bold mb-4 leading-tight">
            让编程学习
            <br />
            <span className="text-yellow-300">变得有趣又简单</span>
          </h1>
          
          <p className="text-lg text-white/80 mb-8 max-w-xl">
            通过图形化编程和代码编程的结合，让孩子在玩耍中学习编程思维，
            培养逻辑思考能力和创造力。
          </p>
          
          <div className="flex flex-wrap gap-4">
            <Link
              to="/courses"
              className="inline-flex items-center space-x-2 bg-white text-blue-600 px-6 py-3 rounded-xl font-semibold hover:bg-gray-100 transition-colors shadow-lg"
            >
              <Play size={20} />
              <span>开始学习</span>
            </Link>
            <Link
              to="/gallery"
              className="inline-flex items-center space-x-2 bg-white/20 backdrop-blur-sm border border-white/30 px-6 py-3 rounded-xl font-semibold hover:bg-white/30 transition-colors"
            >
              <Users size={20} />
              <span>浏览作品</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { icon: BookOpen, label: '课程数', value: totalCourses, color: 'from-blue-500 to-cyan-500' },
          { icon: Trophy, label: '完成任务', value: completedTasks, color: 'from-yellow-500 to-orange-500' },
          { icon: Code2, label: '学习天数', value: 23, color: 'from-purple-500 to-pink-500' },
          { icon: Star, label: '获得徽章', value: 8, color: 'from-green-500 to-emerald-500' },
        ].map((stat, i) => (
          <div key={i} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center mb-4`}>
              <stat.icon size={24} className="text-white" />
            </div>
            <div className="text-3xl font-bold text-gray-800">{stat.value}</div>
            <div className="text-gray-500 text-sm">{stat.label}</div>
          </div>
        ))}
      </section>

      <section>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-800">继续学习</h2>
          <Link to="/courses" className="flex items-center space-x-1 text-blue-600 hover:text-blue-700 font-medium">
            <span>查看全部</span>
            <ArrowRight size={18} />
          </Link>
        </div>
        
        <div className="grid md:grid-cols-3 gap-6">
          {courses.slice(0, 3).map((course) => (
            <Link
              key={course.id}
              to={`/courses/${course.id}`}
              className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-all group"
            >
              <div className="text-5xl mb-4">{course.icon}</div>
              <h3 className="text-xl font-bold text-gray-800 mb-2 group-hover:text-blue-600 transition-colors">
                {course.title}
              </h3>
              <p className="text-gray-500 mb-4 line-clamp-2">{course.description}</p>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">学习进度</span>
                  <span className="font-medium text-blue-600">{course.progress}%</span>
                </div>
                <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-blue-500 to-purple-500 rounded-full transition-all duration-500"
                    style={{ width: `${course.progress}%` }}
                  />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-gradient-to-br from-orange-50 to-pink-50 rounded-3xl p-8 md:p-12">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">学习路径</h2>
          <p className="text-gray-600">从图形化编程到代码编程，循序渐进的学习体验</p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-6">
          {[
            {
              icon: '🎮',
              title: 'Scratch 图形化编程',
              desc: '适合6-10岁，拖拽积木学习编程基础概念',
              color: 'from-orange-400 to-red-400',
              type: 'scratch',
            },
            {
              icon: '🐍',
              title: 'Python 代码编程',
              desc: '适合10-14岁，学习真正的编程语言',
              color: 'from-blue-400 to-indigo-400',
              type: 'python',
            },
            {
              icon: '🌐',
              title: 'JavaScript 网页编程',
              desc: '适合12岁以上，创造交互性网页应用',
              color: 'from-yellow-400 to-orange-400',
              type: 'javascript',
            },
          ].map((path, i) => (
            <div key={i} className="bg-white rounded-2xl p-6 shadow-sm relative overflow-hidden">
              <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${path.color} opacity-10 rounded-full -translate-y-1/2 translate-x-1/2`} />
              <div className="relative">
                <div className="text-5xl mb-4">{path.icon}</div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">{path.title}</h3>
                <p className="text-gray-500 mb-4">{path.desc}</p>
                <div className={`inline-block px-3 py-1 rounded-full text-sm font-medium bg-gradient-to-r ${path.color} text-white`}>
                  {path.type.toUpperCase()}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
