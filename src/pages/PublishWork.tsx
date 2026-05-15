import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { ArrowLeft, Upload, Send, Image } from 'lucide-react'
import { useAppStore } from '@/store'
import { cn, getTypeColor, getTypeLabel } from '@/lib/utils'

export default function PublishWork() {
  const navigate = useNavigate()
  const user = useAppStore((state) => state.user)
  const addWork = useAppStore((state) => state.addWork)

  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [type, setType] = useState<'scratch' | 'python' | 'javascript'>('scratch')
  const [preview, setPreview] = useState('🎨')
  const [submitting, setSubmitting] = useState(false)

  const previewOptions = ['🎮', '🎨', '🐍', '🌐', '🎯', '🚀', '⭐', '🎪', '🎭', '🎡', '🎢', '🎠']

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!title.trim()) {
      alert('请输入作品标题')
      return
    }

    setSubmitting(true)

    setTimeout(() => {
      addWork({
        title: title.trim(),
        description: description.trim() || '暂无描述',
        author: user.name,
        authorAvatar: user.avatar,
        type,
        likes: 0,
        liked: false,
        createdAt: new Date().toISOString().split('T')[0],
        preview,
      })

      alert('作品发布成功！')
      navigate('/gallery')
      setSubmitting(false)
    }, 1000)
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center space-x-4">
        <Link to="/gallery" className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
          <ArrowLeft size={24} className="text-gray-600" />
        </Link>
        <div>
          <h1 className="text-2xl font-bold text-gray-800">发布作品</h1>
          <p className="text-gray-500">分享你的创意作品，让更多人看到</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            作品标题 *
          </label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="给你的作品起一个名字"
            className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
            maxLength={50}
          />
          <p className="text-right text-xs text-gray-400 mt-1">{title.length}/50</p>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            作品类型
          </label>
          <div className="flex flex-wrap gap-3">
            {(['scratch', 'python', 'javascript'] as const).map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setType(t)}
                className={cn(
                  'px-5 py-2.5 rounded-xl font-medium transition-all',
                  type === t
                    ? getTypeColor(t) + ' shadow-md'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                )}
              >
                {getTypeLabel(t)}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            选择作品图标
          </label>
          <div className="flex flex-wrap gap-3">
            {previewOptions.map((icon) => (
              <button
                key={icon}
                type="button"
                onClick={() => setPreview(icon)}
                className={cn(
                  'w-14 h-14 rounded-xl flex items-center justify-center text-3xl transition-all',
                  preview === icon
                    ? 'bg-blue-100 border-2 border-blue-500 scale-110 shadow-md'
                    : 'bg-gray-50 border border-gray-200 hover:border-blue-300 hover:bg-blue-50'
                )}
              >
                {icon}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            作品描述
          </label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="介绍一下你的作品，它有什么功能？你是怎么制作的？"
            rows={4}
            className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all resize-none"
            maxLength={500}
          />
          <p className="text-right text-xs text-gray-400 mt-1">{description.length}/500</p>
        </div>

        <div className="bg-gray-50 rounded-xl p-6">
          <h3 className="font-medium text-gray-700 mb-4 flex items-center space-x-2">
            <Image size={20} />
            <span>预览效果</span>
          </h3>
          <div className="bg-white rounded-xl p-6 border border-gray-200">
            <div className="h-32 bg-gradient-to-br from-gray-50 to-gray-100 rounded-lg flex items-center justify-center mb-4">
              <span className="text-6xl">{preview}</span>
            </div>
            <h4 className="font-bold text-lg text-gray-800">{title || '作品标题'}</h4>
            <p className="text-gray-500 text-sm mt-1">{description || '作品描述将显示在这里'}</p>
            <div className="flex items-center space-x-2 mt-3">
              <span className="text-xl">{user.avatar}</span>
              <span className="text-sm text-gray-600">{user.name}</span>
              <span className={cn('px-2 py-0.5 rounded-full text-xs font-medium', getTypeColor(type))}>
                {getTypeLabel(type)}
              </span>
            </div>
          </div>
        </div>

        <div className="flex justify-end space-x-4 pt-4 border-t border-gray-100">
          <Link
            to="/gallery"
            className="px-6 py-3 rounded-xl font-medium text-gray-600 bg-gray-100 hover:bg-gray-200 transition-colors"
          >
            取消
          </Link>
          <button
            type="submit"
            disabled={submitting}
            className={cn(
              'flex items-center space-x-2 px-8 py-3 rounded-xl font-medium text-white transition-all',
              submitting
                ? 'bg-gray-400 cursor-not-allowed'
                : 'bg-gradient-to-r from-blue-500 to-purple-500 hover:shadow-lg hover:scale-105'
            )}
          >
            {submitting ? (
              <>
                <Upload size={20} className="animate-bounce" />
                <span>发布中...</span>
              </>
            ) : (
              <>
                <Send size={20} />
                <span>发布作品</span>
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  )
}
