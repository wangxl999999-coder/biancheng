import { useParams, Link } from 'react-router-dom'
import { ArrowLeft, Heart, Share2, Download, MessageCircle, Send, Code, Play } from 'lucide-react'
import { useAppStore } from '@/store'
import { cn, getTypeColor, getTypeLabel, formatDate } from '@/lib/utils'
import { useState } from 'react'

const mockComments = [
  { id: 1, author: '编程爱好者', avatar: '😄', content: '做得太棒了！学习了', time: '2小时前', likes: 12 },
  { id: 2, author: '小码农', avatar: '🤖', content: '这个效果是怎么实现的呀？求教程', time: '5小时前', likes: 5 },
  { id: 3, author: '创意达人', avatar: '🎨', content: '创意满满，点赞支持！', time: '1天前', likes: 8 },
]

export default function WorkDetail() {
  const { workId } = useParams()
  const work = useAppStore((state) => state.works.find((w) => w.id === workId))
  const likeWork = useAppStore((state) => state.likeWork)
  const user = useAppStore((state) => state.user)

  const [commentText, setCommentText] = useState('')
  const [comments, setComments] = useState(mockComments)

  if (!work) {
    return (
      <div className="text-center py-16">
        <div className="text-6xl mb-4">📭</div>
        <h2 className="text-2xl font-bold text-gray-800 mb-2">作品不存在</h2>
        <p className="text-gray-500 mb-6">该作品可能已被删除或不存在</p>
        <Link to="/gallery" className="inline-flex items-center space-x-2 px-6 py-3 bg-blue-500 text-white rounded-xl font-medium hover:bg-blue-600 transition-colors">
          <ArrowLeft size={20} />
          <span>返回作品广场</span>
        </Link>
      </div>
    )
  }

  const addComment = () => {
    if (!commentText.trim()) return
    const newComment = {
      id: comments.length + 1,
      author: user.name,
      avatar: user.avatar,
      content: commentText.trim(),
      time: '刚刚',
      likes: 0,
    }
    setComments([newComment, ...comments])
    setCommentText('')
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-4">
        <Link to="/gallery" className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
          <ArrowLeft size={24} className="text-gray-600" />
        </Link>
        <div>
          <h1 className="text-2xl font-bold text-gray-800">{work.title}</h1>
          <div className="flex items-center space-x-3 mt-1">
            <span className={cn('px-2 py-0.5 rounded-full text-xs font-medium', getTypeColor(work.type))}>
              {getTypeLabel(work.type)}
            </span>
            <span className="text-gray-500 text-sm">{formatDate(work.createdAt)}</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100">
            <div className="h-80 bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 flex items-center justify-center relative">
              <span className="text-9xl animate-bounce">{work.preview}</span>
              <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent" />
            </div>

            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center space-x-4">
                  <div className="w-14 h-14 bg-gradient-to-br from-blue-100 to-purple-100 rounded-2xl flex items-center justify-center">
                    <span className="text-3xl">{work.authorAvatar}</span>
                  </div>
                  <div>
                    <div className="font-bold text-gray-800 text-lg">{work.author}</div>
                    <div className="text-gray-500 text-sm">创作者</div>
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <button
                    onClick={() => likeWork(work.id)}
                    className={cn(
                      'flex items-center space-x-2 px-5 py-2.5 rounded-xl font-medium transition-all',
                      work.liked
                        ? 'bg-red-100 text-red-600'
                        : 'bg-gray-100 text-gray-600 hover:bg-red-50 hover:text-red-600'
                    )}
                  >
                    <Heart size={20} fill={work.liked ? 'currentColor' : 'none'} />
                    <span>{work.likes} 点赞</span>
                  </button>
                  <button className="flex items-center space-x-2 px-5 py-2.5 rounded-xl font-medium bg-gray-100 text-gray-600 hover:bg-gray-200 transition-colors">
                    <Share2 size={20} />
                    <span>分享</span>
                  </button>
                  <button className="flex items-center space-x-2 px-5 py-2.5 rounded-xl font-medium bg-blue-500 text-white hover:bg-blue-600 transition-colors">
                    <Download size={20} />
                    <span>下载</span>
                  </button>
                </div>
              </div>

              <div className="bg-gray-50 rounded-xl p-5">
                <h3 className="font-bold text-gray-800 mb-2">作品简介</h3>
                <p className="text-gray-600">{work.description}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <h3 className="font-bold text-gray-800 mb-4 flex items-center space-x-2">
              <Code className="text-blue-500" />
              <span>源码预览</span>
            </h3>
            <div className="bg-gray-900 rounded-xl p-5 overflow-x-auto">
              <pre className="text-gray-100 font-mono text-sm">
                <code>
{work.type === 'scratch' ? `// Scratch 积木代码
when_green_flag_clicked()
{
  move(10)
  turn_right(15)
  say("Hello!")
}` : work.type === 'python' ? `# Python 示例代码
def hello():
    print("Hello, World!")
    
hello()` : `// JavaScript 示例代码
function hello() {
    console.log("Hello, World!");
}

hello();`}
                </code>
              </pre>
            </div>
            <div className="mt-4 flex items-center justify-between">
              <span className="text-sm text-gray-500">共 5 行代码</span>
              <button className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-lg font-medium hover:shadow-lg transition-all">
                <Play size={16} />
                <span>在线运行</span>
              </button>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <h3 className="font-bold text-gray-800 mb-6 flex items-center space-x-2">
              <MessageCircle className="text-blue-500" />
              <span>评论 ({comments.length})</span>
            </h3>

            <div className="flex items-start space-x-4 mb-6">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-100 to-purple-100 rounded-xl flex items-center justify-center flex-shrink-0">
                <span className="text-xl">{user.avatar}</span>
              </div>
              <div className="flex-1">
                <textarea
                  value={commentText}
                  onChange={(e) => setCommentText(e.target.value)}
                  placeholder="写下你的评论..."
                  className="w-full p-4 border border-gray-200 rounded-xl resize-none focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  rows={3}
                />
                <div className="mt-3 flex justify-end">
                  <button
                    onClick={addComment}
                    disabled={!commentText.trim()}
                    className={cn(
                      'flex items-center space-x-2 px-5 py-2.5 rounded-xl font-medium transition-colors',
                      commentText.trim()
                        ? 'bg-blue-500 text-white hover:bg-blue-600'
                        : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                    )}
                  >
                    <Send size={18} />
                    <span>发送评论</span>
                  </button>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              {comments.map((comment) => (
                <div key={comment.id} className="flex items-start space-x-4 p-4 bg-gray-50 rounded-xl">
                  <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-sm flex-shrink-0">
                    <span className="text-xl">{comment.avatar}</span>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-medium text-gray-800">{comment.author}</span>
                      <span className="text-xs text-gray-400">{comment.time}</span>
                    </div>
                    <p className="text-gray-600 text-sm">{comment.content}</p>
                    <div className="mt-2 flex items-center space-x-4">
                      <button className="flex items-center space-x-1 text-xs text-gray-500 hover:text-red-500 transition-colors">
                        <Heart size={14} />
                        <span>{comment.likes}</span>
                      </button>
                      <button className="text-xs text-gray-500 hover:text-blue-500 transition-colors">
                        回复
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <h3 className="font-bold text-gray-800 mb-4">作品统计</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-red-50 rounded-xl">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
                    <Heart size={20} className="text-red-500" />
                  </div>
                  <span className="text-gray-700 font-medium">获赞</span>
                </div>
                <span className="text-2xl font-bold text-red-500">{work.likes}</span>
              </div>
              <div className="flex items-center justify-between p-4 bg-blue-50 rounded-xl">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                    <Eye size={20} className="text-blue-500" />
                  </div>
                  <span className="text-gray-700 font-medium">浏览</span>
                </div>
                <span className="text-2xl font-bold text-blue-500">234</span>
              </div>
              <div className="flex items-center justify-between p-4 bg-purple-50 rounded-xl">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                    <MessageCircle size={20} className="text-purple-500" />
                  </div>
                  <span className="text-gray-700 font-medium">评论</span>
                </div>
                <span className="text-2xl font-bold text-purple-500">{comments.length}</span>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl p-6 text-white">
            <h3 className="font-bold mb-2">你也可以创作！</h3>
            <p className="text-white/80 text-sm mb-4">
              学习编程，发布你的第一个作品，展示你的创意
            </p>
            <Link
              to="/courses"
              className="block w-full py-3 bg-white text-blue-600 rounded-xl font-bold text-center hover:bg-gray-50 transition-colors"
            >
              开始学习
            </Link>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <h3 className="font-bold text-gray-800 mb-4">推荐作品</h3>
            <div className="space-y-3">
              {[
                { title: '跳舞的小猫', preview: '🐱', likes: 89 },
                { title: '计算器', preview: '🧮', likes: 156 },
                { title: '打地鼠游戏', preview: '🔨', likes: 234 },
              ].map((item, i) => (
                <div key={i} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors cursor-pointer">
                  <span className="text-2xl">{item.preview}</span>
                  <div className="flex-1 min-w-0">
                    <div className="font-medium text-gray-800 text-sm truncate">{item.title}</div>
                    <div className="text-xs text-gray-500">{item.likes} 赞</div>
                  </div>
                  <Heart size={14} className="text-gray-400" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
