import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Lock, ChevronRight, Star } from 'lucide-react'
import { useAppStore } from '@/store'
import { cn } from '@/lib/utils'

export default function Courses() {
  const courses = useAppStore((state) => state.courses)
  const [filter, setFilter] = useState<'all' | 'scratch' | 'python' | 'javascript'>('all')

  const filteredCourses = filter === 'all' 
    ? courses 
    : courses.filter((c) => c.subChapters.some((s) => s.tasks.some((t) => t.type === filter)))

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-800 mb-2">课程中心</h1>
        <p className="text-gray-500">选择适合的课程开始你的编程之旅</p>
      </div>

      <div className="flex flex-wrap gap-2">
        {[
          { key: 'all', label: '全部' },
          { key: 'scratch', label: 'Scratch' },
          { key: 'python', label: 'Python' },
          { key: 'javascript', label: 'JavaScript' },
        ].map((item) => (
          <button
            key={item.key}
            onClick={() => setFilter(item.key as typeof filter)}
            className={cn(
              'px-4 py-2 rounded-lg font-medium transition-colors',
              filter === item.key
                ? 'bg-blue-600 text-white'
                : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'
            )}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="space-y-6">
        {filteredCourses.map((course) => (
          <div
            key={course.id}
            className={cn(
              'bg-white rounded-2xl overflow-hidden shadow-sm border transition-all',
              course.unlocked ? 'border-gray-100 hover:shadow-md' : 'border-gray-200 opacity-75'
            )}
          >
            <div className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-4">
                  <span className="text-5xl">{course.icon}</span>
                  <div>
                    <h2 className="text-xl font-bold text-gray-800">{course.title}</h2>
                    <p className="text-gray-500 mt-1">{course.description}</p>
                  </div>
                </div>
                {!course.unlocked && (
                  <div className="flex items-center space-x-2 text-gray-400">
                    <Lock size={20} />
                    <span className="text-sm">未解锁</span>
                  </div>
                )}
              </div>

              <div className="mb-4">
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-gray-500">总体进度</span>
                  <span className="font-medium text-blue-600">{course.progress}%</span>
                </div>
                <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-blue-500 to-purple-500 rounded-full transition-all duration-500"
                    style={{ width: `${course.progress}%` }}
                  />
                </div>
              </div>

              <div className="space-y-3">
                {course.subChapters.map((sub) => (
                  <div
                    key={sub.id}
                    className={cn(
                      'border rounded-xl p-4',
                      sub.unlocked ? 'border-gray-200' : 'border-gray-100 bg-gray-50'
                    )}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        {!sub.unlocked && <Lock size={16} className="text-gray-400" />}
                        <span className={cn('font-medium', sub.unlocked ? 'text-gray-800' : 'text-gray-400')}>
                          {sub.title}
                        </span>
                        <span className="text-sm text-gray-400">
                          ({sub.tasks.filter((t) => t.completed).length}/{sub.tasks.length})
                        </span>
                      </div>
                      {sub.unlocked && (
                        <Link
                          to={`/courses/${course.id}`}
                          className="text-blue-600 hover:text-blue-700 font-medium text-sm flex items-center space-x-1"
                        >
                          <span>进入学习</span>
                          <ChevronRight size={16} />
                        </Link>
                      )}
                    </div>

                    {sub.unlocked && (
                      <div className="mt-3 flex flex-wrap gap-2">
                        {sub.tasks.map((task) => (
                          <Link
                            key={task.id}
                            to={task.type === 'scratch' ? `/scratch/${task.id}` : `/code/${task.id}`}
                            className={cn(
                              'inline-flex items-center space-x-1 px-3 py-1.5 rounded-lg text-sm transition-colors',
                              task.completed
                                ? 'bg-green-100 text-green-700'
                                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                            )}
                          >
                            {task.completed ? '✅' : <Star size={12} />}
                            <span>{task.title}</span>
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
