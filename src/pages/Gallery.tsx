import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Heart, Eye, Search, Filter, Grid, List, Plus, Users, TrendingUp } from 'lucide-react'
import { useAppStore } from '@/store'
import { cn, getTypeColor, getTypeLabel, formatDate } from '@/lib/utils'

export default function Gallery() {
  const works = useAppStore((state) => state.works)
  const likeWork = useAppStore((state) => state.likeWork)
  const user = useAppStore((state) => state.user)

  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
  const [filterType, setFilterType] = useState<'all' | 'scratch' | 'python' | 'javascript'>('all')
  const [sortBy, setSortBy] = useState<'latest' | 'popular'>('latest')
  const [searchQuery, setSearchQuery] = useState('')

  const filteredWorks = works
    .filter((work) => {
      const matchesType = filterType === 'all' || work.type === filterType
      const matchesSearch =
        work.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        work.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        work.author.toLowerCase().includes(searchQuery.toLowerCase())
      return matchesType && matchesSearch
    })
    .sort((a, b) => {
      if (sortBy === 'popular') {
        return b.likes - a.likes
      }
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    })

  return (
    <div className="space-y-8">
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-800 mb-2 flex items-center space-x-3">
            <span>🎨</span>
            <span>作品广场</span>
          </h1>
          <p className="text-gray-500">发现优秀作品，分享你的创意</p>
        </div>
        <Link
          to="/gallery/publish"
          className="flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-xl font-medium hover:shadow-lg transition-all"
        >
          <Plus size={20} />
          <span>发布作品</span>
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl p-6 text-white">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
              <Users size={24} />
            </div>
            <span className="text-3xl font-bold">{works.length}</span>
          </div>
          <div className="text-lg font-semibold">总作品数</div>
          <div className="text-blue-100 text-sm">持续增长中</div>
        </div>

        <div className="bg-gradient-to-br from-pink-500 to-rose-500 rounded-2xl p-6 text-white">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
              <Heart size={24} />
            </div>
            <span className="text-3xl font-bold">
              {works.reduce((acc, w) => acc + w.likes, 0)}
            </span>
          </div>
          <div className="text-lg font-semibold">总点赞数</div>
          <div className="text-pink-100 text-sm">大家的认可</div>
        </div>

        <div className="bg-gradient-to-br from-green-500 to-emerald-500 rounded-2xl p-6 text-white">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
              <Eye size={24} />
            </div>
            <span className="text-3xl font-bold">3.2k</span>
          </div>
          <div className="text-lg font-semibold">总浏览量</div>
          <div className="text-green-100 text-sm">作品影响力</div>
        </div>

        <div className="bg-gradient-to-br from-orange-500 to-amber-500 rounded-2xl p-6 text-white">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
              <TrendingUp size={24} />
            </div>
            <span className="text-3xl font-bold">+15%</span>
          </div>
          <div className="text-lg font-semibold">本周增长</div>
          <div className="text-orange-100 text-sm">活跃度提升</div>
        </div>
      </div>

      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center space-x-4 flex-1 max-w-md">
            <div className="relative flex-1">
              <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="搜索作品..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>

          <div className="flex items-center space-x-3">
            <div className="flex items-center space-x-1">
              <Filter size={16} className="text-gray-500" />
              {(['all', 'scratch', 'python', 'javascript'] as const).map((type) => (
                <button
                  key={type}
                  onClick={() => setFilterType(type)}
                  className={cn(
                    'px-3 py-1.5 rounded-lg text-sm font-medium transition-colors',
                    filterType === type
                      ? 'bg-blue-100 text-blue-700'
                      : 'text-gray-600 hover:bg-gray-100'
                  )}
                >
                  {type === 'all' ? '全部' : getTypeLabel(type)}
                </button>
              ))}
            </div>

            <div className="h-6 w-px bg-gray-200" />

            <div className="flex items-center space-x-1">
              <button
                onClick={() => setSortBy('latest')}
                className={cn(
                  'px-3 py-1.5 rounded-lg text-sm font-medium transition-colors',
                  sortBy === 'latest'
                    ? 'bg-blue-100 text-blue-700'
                    : 'text-gray-600 hover:bg-gray-100'
                )}
              >
                最新
              </button>
              <button
                onClick={() => setSortBy('popular')}
                className={cn(
                  'px-3 py-1.5 rounded-lg text-sm font-medium transition-colors',
                  sortBy === 'popular'
                    ? 'bg-blue-100 text-blue-700'
                    : 'text-gray-600 hover:bg-gray-100'
                )}
              >
                热门
              </button>
            </div>

            <div className="h-6 w-px bg-gray-200" />

            <div className="flex items-center bg-gray-100 rounded-lg p-1">
              <button
                onClick={() => setViewMode('grid')}
                className={cn(
                  'p-2 rounded-md transition-colors',
                  viewMode === 'grid' ? 'bg-white shadow-sm text-blue-600' : 'text-gray-500'
                )}
              >
                <Grid size={18} />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={cn(
                  'p-2 rounded-md transition-colors',
                  viewMode === 'list' ? 'bg-white shadow-sm text-blue-600' : 'text-gray-500'
                )}
              >
                <List size={18} />
              </button>
            </div>
          </div>
        </div>
      </div>

      {filteredWorks.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-2xl border border-gray-100">
          <div className="text-6xl mb-4">🔍</div>
          <h3 className="text-xl font-bold text-gray-800 mb-2">没有找到作品</h3>
          <p className="text-gray-500">试试其他搜索条件或分类</p>
        </div>
      ) : viewMode === 'grid' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredWorks.map((work) => (
            <Link
              key={work.id}
              to={`/gallery/${work.id}`}
              className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-lg transition-all group"
            >
              <div className="h-48 bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center relative overflow-hidden">
                <span className="text-7xl group-hover:scale-110 transition-transform duration-300">
                  {work.preview}
                </span>
                <span
                  className={cn(
                    'absolute top-3 right-3 px-3 py-1 rounded-full text-xs font-medium',
                    getTypeColor(work.type)
                  )}
                >
                  {getTypeLabel(work.type)}
                </span>
              </div>

              <div className="p-5">
                <h3 className="font-bold text-lg text-gray-800 group-hover:text-blue-600 transition-colors mb-2">
                  {work.title}
                </h3>
                <p className="text-gray-500 text-sm line-clamp-2 mb-4">{work.description}</p>

                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <span className="text-xl">{work.authorAvatar}</span>
                    <span className="text-sm text-gray-600 font-medium">{work.author}</span>
                  </div>
                  <div className="flex items-center space-x-4">
                    <button
                      onClick={(e) => {
                        e.preventDefault()
                        likeWork(work.id)
                      }}
                      className={cn(
                        'flex items-center space-x-1 text-sm transition-colors',
                        work.liked ? 'text-red-500' : 'text-gray-500 hover:text-red-500'
                      )}
                    >
                      <Heart size={16} fill={work.liked ? 'currentColor' : 'none'} />
                      <span>{work.likes}</span>
                    </button>
                  </div>
                </div>

                <div className="mt-3 pt-3 border-t border-gray-100 text-xs text-gray-400">
                  {formatDate(work.createdAt)}
                </div>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <div className="space-y-4">
          {filteredWorks.map((work) => (
            <Link
              key={work.id}
              to={`/gallery/${work.id}`}
              className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-lg transition-all flex items-center space-x-6 group"
            >
              <div className="w-20 h-20 bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl flex items-center justify-center flex-shrink-0">
                <span className="text-4xl">{work.preview}</span>
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center space-x-3 mb-2">
                  <h3 className="font-bold text-lg text-gray-800 group-hover:text-blue-600 transition-colors truncate">
                    {work.title}
                  </h3>
                  <span className={cn('px-2 py-0.5 rounded-full text-xs font-medium', getTypeColor(work.type))}>
                    {getTypeLabel(work.type)}
                  </span>
                </div>
                <p className="text-gray-500 text-sm line-clamp-1">{work.description}</p>
              </div>

              <div className="flex items-center space-x-6 flex-shrink-0">
                <div className="flex items-center space-x-2">
                  <span className="text-2xl">{work.authorAvatar}</span>
                  <span className="text-sm text-gray-600 font-medium">{work.author}</span>
                </div>

                <div className="flex items-center space-x-1 text-gray-500">
                  <Heart size={16} fill={work.liked ? 'currentColor' : 'none'} className={work.liked ? 'text-red-500' : ''} />
                  <span className="text-sm font-medium">{work.likes}</span>
                </div>

                <div className="text-sm text-gray-400">{formatDate(work.createdAt)}</div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}
