import { useParams, Link } from 'react-router-dom'
import { ArrowLeft, CheckCircle2, Circle, Play, Lock } from 'lucide-react'
import { useAppStore } from '@/store'
import { cn, getDifficultyStars, getTypeColor, getTypeLabel } from '@/lib/utils'

export default function CourseDetail() {
  const { courseId } = useParams()
  const course = useAppStore((state) =>
    state.courses.find((c) => c.id === courseId)
  )

  if (!course) {
    return <div className="text-center py-12 text-gray-500">课程不存在</div>
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center space-x-4">
        <Link
          to="/courses"
          className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <ArrowLeft size={24} className="text-gray-600" />
        </Link>
        <div>
          <h1 className="text-3xl font-bold text-gray-800 flex items-center space-x-3">
            <span>{course.icon}</span>
            <span>{course.title}</span>
          </h1>
          <p className="text-gray-500 mt-1">{course.description}</p>
        </div>
      </div>

      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
        <div className="flex justify-between items-center mb-4">
          <span className="text-gray-600 font-medium">课程总进度</span>
          <span className="text-blue-600 font-bold text-xl">{course.progress}%</span>
        </div>
        <div className="h-4 bg-gray-100 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-full transition-all duration-500"
            style={{ width: `${course.progress}%` }}
          />
        </div>
      </div>

      <div className="space-y-6">
        {course.subChapters.map((subChapter, subIndex) => (
          <div
            key={subChapter.id}
            className={cn(
              'bg-white rounded-2xl overflow-hidden shadow-sm border transition-all',
              subChapter.unlocked ? 'border-gray-100' : 'border-gray-200 opacity-60'
            )}
          >
            <div className="p-6 bg-gradient-to-r from-gray-50 to-white border-b border-gray-100">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white font-bold text-xl">
                    {subIndex + 1}
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-gray-800 flex items-center space-x-2">
                      <span>{subChapter.title}</span>
                      {!subChapter.unlocked && <Lock size={18} className="text-gray-400" />}
                    </h2>
                    <p className="text-gray-500 text-sm mt-1">
                      完成 {subChapter.tasks.filter((t) => t.completed).length} / {subChapter.tasks.length} 个任务
                    </p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-24 h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-green-500 transition-all duration-500"
                      style={{
                        width: `${(subChapter.tasks.filter((t) => t.completed).length / subChapter.tasks.length) * 100}%`,
                      }}
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="divide-y divide-gray-100">
              {subChapter.tasks.map((task, taskIndex) => (
                <Link
                  key={task.id}
                  to={
                    subChapter.unlocked
                      ? task.type === 'scratch'
                        ? `/scratch/${task.id}`
                        : `/code/${task.id}`
                      : '#'
                  }
                  className={cn(
                    'p-4 flex items-center justify-between transition-colors',
                    subChapter.unlocked
                      ? 'hover:bg-gray-50 cursor-pointer'
                      : 'cursor-not-allowed'
                  )}
                >
                  <div className="flex items-center space-x-4">
                    <div className="w-10 h-10 rounded-lg flex items-center justify-center">
                      {task.completed ? (
                        <CheckCircle2 size={24} className="text-green-500" />
                      ) : subChapter.unlocked ? (
                        <Circle size={24} className="text-gray-300" />
                      ) : (
                        <Lock size={20} className="text-gray-400" />
                      )}
                    </div>
                    <div>
                      <div className="flex items-center space-x-2">
                        <span className={cn('font-medium', task.completed ? 'text-green-600' : 'text-gray-800')}>
                          {taskIndex + 1}. {task.title}
                        </span>
                        <span className={cn('px-2 py-0.5 rounded-full text-xs font-medium', getTypeColor(task.type))}>
                          {getTypeLabel(task.type)}
                        </span>
                      </div>
                      <p className="text-gray-500 text-sm mt-1">{task.description}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <span className="text-yellow-500 text-sm">{getDifficultyStars(task.difficulty)}</span>
                    {subChapter.unlocked && (
                      <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
                        <Play size={18} />
                      </div>
                    )}
                  </div>
                </Link>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
