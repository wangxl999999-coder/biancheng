import { useState, useEffect, useCallback } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { ArrowLeft, Play, Save, Download, Share2, RotateCcw, Flag, Trash2 } from 'lucide-react'
import { useAppStore } from '@/store'
import { cn } from '@/lib/utils'

interface Block {
  id: string
  type: string
  category: string
  label: string
  color: string
  code?: string
  children?: Block[]
}

const blockCategories = [
  { name: '运动', color: '#4C97FF', icon: '🏃' },
  { name: '外观', color: '#9966FF', icon: '🎨' },
  { name: '声音', color: '#CF63CF', icon: '🎵' },
  { name: '事件', color: '#FFBF00', icon: '⚡' },
  { name: '控制', color: '#FFAB19', icon: '🎛️' },
  { name: '侦测', color: '#5CB1D6', icon: '👁️' },
  { name: '运算', color: '#59C059', icon: '🔢' },
  { name: '变量', color: '#FF8C1A', icon: '📦' },
]

const categoryBlocks: Record<string, Block[]> = {
  '运动': [
    { id: 'm1', type: 'move', category: '运动', label: '移动 10 步', color: '#4C97FF', code: 'move(10)' },
    { id: 'm2', type: 'turn_right', category: '运动', label: '右转 15 度', color: '#4C97FF', code: 'turnRight(15)' },
    { id: 'm3', type: 'turn_left', category: '运动', label: '左转 15 度', color: '#4C97FF', code: 'turnLeft(15)' },
    { id: 'm4', type: 'goto', category: '运动', label: '移动到 x: 0 y: 0', color: '#4C97FF', code: 'goto(0, 0)' },
    { id: 'm5', type: 'glide', category: '运动', label: '滑行 1 秒到 x: 0 y: 0', color: '#4C97FF', code: 'glide(1, 0, 0)' },
  ],
  '外观': [
    { id: 'l1', type: 'say', category: '外观', label: '说 "你好！" 2 秒', color: '#9966FF', code: 'say("你好！", 2)' },
    { id: 'l2', type: 'think', category: '外观', label: '思考 "嗯..." 2 秒', color: '#9966FF', code: 'think("嗯...", 2)' },
    { id: 'l3', type: 'show', category: '外观', label: '显示', color: '#9966FF', code: 'show()' },
    { id: 'l4', type: 'hide', category: '外观', label: '隐藏', color: '#9966FF', code: 'hide()' },
    { id: 'l5', type: 'change_size', category: '外观', label: '将大小增加 10', color: '#9966FF', code: 'changeSize(10)' },
  ],
  '声音': [
    { id: 's1', type: 'play_sound', category: '声音', label: '播放声音 "喵"', color: '#CF63CF', code: 'playSound("meow")' },
    { id: 's2', type: 'stop_all_sounds', category: '声音', label: '停止所有声音', color: '#CF63CF', code: 'stopAllSounds()' },
  ],
  '事件': [
    { id: 'e1', type: 'when_flag_clicked', category: '事件', label: '当 绿旗 被点击', color: '#FFBF00', code: 'whenFlagClicked()' },
    { id: 'e2', type: 'when_key_pressed', category: '事件', label: '当 空格 键被按下', color: '#FFBF00', code: 'whenKeyPressed("space")' },
    { id: 'e3', type: 'when_clicked', category: '事件', label: '当角色被点击', color: '#FFBF00', code: 'whenClicked()' },
  ],
  '控制': [
    { id: 'c1', type: 'wait', category: '控制', label: '等待 1 秒', color: '#FFAB19', code: 'wait(1)' },
    { id: 'c2', type: 'repeat', category: '控制', label: '重复 10 次', color: '#FFAB19', code: 'repeat(10)' },
    { id: 'c3', type: 'forever', category: '控制', label: '永远重复', color: '#FFAB19', code: 'forever()' },
    { id: 'c4', type: 'if', category: '控制', label: '如果 那么', color: '#FFAB19', code: 'if()' },
    { id: 'c5', type: 'if_else', category: '控制', label: '如果 那么 否则', color: '#FFAB19', code: 'ifElse()' },
  ],
  '侦测': [
    { id: 'd1', type: 'touching', category: '侦测', label: '碰到 鼠标指针 ?', color: '#5CB1D6', code: 'touching("mouse")' },
    { id: 'd2', type: 'key_pressed', category: '侦测', label: '按键 空格 是否按下?', color: '#5CB1D6', code: 'keyPressed("space")' },
    { id: 'd3', type: 'mouse_down', category: '侦测', label: '鼠标是否按下?', color: '#5CB1D6', code: 'mouseDown()' },
  ],
  '运算': [
    { id: 'o1', type: 'add', category: '运算', label: '1 + 1', color: '#59C059', code: '1 + 1' },
    { id: 'o2', type: 'subtract', category: '运算', label: '1 - 1', color: '#59C059', code: '1 - 1' },
    { id: 'o3', type: 'multiply', category: '运算', label: '1 * 1', color: '#59C059', code: '1 * 1' },
    { id: 'o4', type: 'divide', category: '运算', label: '1 / 1', color: '#59C059', code: '1 / 1' },
    { id: 'o5', type: 'random', category: '运算', label: '取 1 到 10 间的随机数', color: '#59C059', code: 'random(1, 10)' },
  ],
  '变量': [
    { id: 'v1', type: 'set_variable', category: '变量', label: '将 变量 设为 0', color: '#FF8C1A', code: 'setVariable("变量", 0)' },
    { id: 'v2', type: 'change_variable', category: '变量', label: '将 变量 增加 1', color: '#FF8C1A', code: 'changeVariable("变量", 1)' },
  ],
}

export default function ScratchEditor() {
  const { taskId } = useParams()
  const navigate = useNavigate()
  const task = useAppStore((state) => {
    for (const course of state.courses) {
      for (const sub of course.subChapters) {
        const found = sub.tasks.find((t) => t.id === taskId)
        if (found) return found
      }
    }
    return null
  })
  const completeTask = useAppStore((state) => state.completeTask)
  const autoSave = useAppStore((state) => state.autoSave)

  const [selectedCategory, setSelectedCategory] = useState('运动')
  const [codeBlocks, setCodeBlocks] = useState<Block[]>([])
  const [isRunning, setIsRunning] = useState(false)
  const [catPosition, setCatPosition] = useState({ x: 0, y: 0 })
  const [catSaying, setCatSaying] = useState<string | null>(null)
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    if (autoSave && codeBlocks.length > 0) {
      const timer = setTimeout(() => {
        setSaved(true)
        setTimeout(() => setSaved(false), 2000)
      }, 1000)
      return () => clearTimeout(timer)
    }
  }, [codeBlocks, autoSave])

  const addBlock = useCallback((block: Block) => {
    setCodeBlocks((prev) => [...prev, { ...block, id: `${block.id}-${Date.now()}` }])
  }, [])

  const removeBlock = useCallback((index: number) => {
    setCodeBlocks((prev) => prev.filter((_, i) => i !== index))
  }, [])

  const runCode = useCallback(() => {
    setIsRunning(true)
    setCatPosition({ x: 0, y: 0 })
    setCatSaying(null)

    let delay = 0
    codeBlocks.forEach((block) => {
      setTimeout(() => {
        switch (block.type) {
          case 'move':
            setCatPosition((prev) => ({ ...prev, x: prev.x + 50 }))
            break
          case 'say':
            setCatSaying('你好！')
            setTimeout(() => setCatSaying(null), 2000)
            break
          case 'turn_right':
          case 'turn_left':
            break
        }
      }, delay)
      delay += 500
    })

    setTimeout(() => setIsRunning(false), delay)
  }, [codeBlocks])

  const resetStage = useCallback(() => {
    setCatPosition({ x: 0, y: 0 })
    setCatSaying(null)
    setIsRunning(false)
  }, [])

  if (!task) {
    return <div className="text-center py-12 text-gray-500">任务不存在</div>
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between bg-white rounded-xl p-4 shadow-sm border border-gray-100">
        <div className="flex items-center space-x-4">
          <Link to="/courses" className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
            <ArrowLeft size={24} className="text-gray-600" />
          </Link>
          <div>
            <h1 className="text-xl font-bold text-gray-800">{task.title}</h1>
            <p className="text-gray-500 text-sm">{task.description}</p>
          </div>
        </div>
        <div className="flex items-center space-x-3">
          <div className="flex items-center space-x-2 text-sm">
            {saved && <span className="text-green-600">✓ 已自动保存</span>}
          </div>
          <button
            onClick={resetStage}
            className="flex items-center space-x-2 px-4 py-2 rounded-lg bg-gray-100 text-gray-600 hover:bg-gray-200 transition-colors"
          >
            <RotateCcw size={18} />
            <span>重置</span>
          </button>
          <button
            onClick={() => {
              completeTask(task.id)
              alert('🎉 恭喜！任务完成！\n\n你太棒了！继续加油学习吧！')
              navigate('/courses')
            }}
            className="flex items-center space-x-2 px-4 py-2 rounded-lg bg-green-500 text-white hover:bg-green-600 transition-colors"
          >
            <Save size={18} />
            <span>完成任务</span>
          </button>
          <button
            onClick={() => alert('分享功能开发中...')}
            className="flex items-center space-x-2 px-4 py-2 rounded-lg bg-blue-500 text-white hover:bg-blue-600 transition-colors"
          >
            <Share2 size={18} />
            <span>分享作品</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-4 h-[calc(100vh-220px)]">
        <div className="col-span-2 bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="p-3 border-b border-gray-100">
            <h3 className="font-bold text-gray-700">积木</h3>
          </div>
          <div className="flex flex-col">
            {blockCategories.map((cat) => (
              <button
                key={cat.name}
                onClick={() => setSelectedCategory(cat.name)}
                className={cn(
                  'flex items-center space-x-2 px-4 py-3 text-left transition-colors',
                  selectedCategory === cat.name ? 'bg-gray-100' : 'hover:bg-gray-50'
                )}
              >
                <span>{cat.icon}</span>
                <span className="font-medium" style={{ color: cat.color }}>
                  {cat.name}
                </span>
              </button>
            ))}
          </div>
        </div>

        <div className="col-span-3 bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="p-3 border-b border-gray-100 bg-gray-50">
            <h3 className="font-bold text-gray-700">{selectedCategory} 积木</h3>
          </div>
          <div className="p-3 space-y-2 overflow-y-auto h-[calc(100%-60px)]">
            {categoryBlocks[selectedCategory]?.map((block) => (
              <div
                key={block.id}
                onClick={() => addBlock(block)}
                className="cursor-pointer rounded-lg px-4 py-3 text-white font-medium text-sm shadow-md hover:shadow-lg transition-all transform hover:scale-105"
                style={{ backgroundColor: block.color }}
              >
                {block.label}
              </div>
            ))}
          </div>
        </div>

        <div className="col-span-4 bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden flex flex-col">
          <div className="p-3 border-b border-gray-100 flex items-center justify-between bg-gray-50">
            <h3 className="font-bold text-gray-700">代码区</h3>
            {codeBlocks.length > 0 && (
              <button
                onClick={() => setCodeBlocks([])}
                className="text-sm text-red-500 hover:text-red-600 flex items-center space-x-1"
              >
                <Trash2 size={14} />
                <span>清空</span>
              </button>
            )}
          </div>
          <div className="flex-1 p-4 overflow-y-auto bg-gray-50/50">
            {codeBlocks.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-gray-400">
                <div className="text-6xl mb-4">📦</div>
                <p>从左侧拖拽积木到这里</p>
                <p className="text-sm">或点击积木添加</p>
              </div>
            ) : (
              <div className="space-y-1">
                {codeBlocks.map((block, index) => (
                  <div
                    key={block.id}
                    className="relative group"
                  >
                    <div
                      className="rounded-lg px-4 py-3 text-white font-medium text-sm shadow flex items-center justify-between"
                      style={{ backgroundColor: block.color }}
                    >
                      <span>{block.label}</span>
                      <button
                        onClick={() => removeBlock(index)}
                        className="opacity-0 group-hover:opacity-100 transition-opacity bg-white/20 hover:bg-white/30 rounded-full p-1"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
          <div className="p-3 border-t border-gray-100">
            <button
              onClick={runCode}
              disabled={isRunning || codeBlocks.length === 0}
              className={cn(
                'w-full flex items-center justify-center space-x-2 py-3 rounded-xl font-bold text-white transition-all',
                isRunning
                  ? 'bg-gray-400'
                  : codeBlocks.length === 0
                  ? 'bg-gray-300 cursor-not-allowed'
                  : 'bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 shadow-lg hover:shadow-xl'
              )}
            >
              <Flag size={20} />
              <span>{isRunning ? '运行中...' : '运行代码'}</span>
            </button>
          </div>
        </div>

        <div className="col-span-3 bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden flex flex-col">
          <div className="p-3 border-b border-gray-100 flex items-center justify-between bg-gradient-to-r from-blue-50 to-purple-50">
            <h3 className="font-bold text-gray-700">舞台</h3>
            <div className="flex items-center space-x-2">
              <span className="text-sm text-gray-500">位置: ({catPosition.x}, {catPosition.y})</span>
            </div>
          </div>
          <div className="flex-1 relative overflow-hidden bg-gradient-to-br from-sky-100 via-blue-50 to-indigo-100">
            <div className="absolute inset-0 opacity-20">
              {[...Array(20)].map((_, i) => (
                <div
                  key={i}
                  className="absolute w-2 h-2 bg-white rounded-full"
                  style={{
                    left: `${Math.random() * 100}%`,
                    top: `${Math.random() * 100}%`,
                  }}
                />
              ))}
            </div>
            
            <div
              className={cn(
                'absolute transition-all duration-500 transform',
                isRunning && 'animate-bounce'
              )}
              style={{
                left: `calc(50% + ${catPosition.x}px)`,
                top: `calc(50% + ${catPosition.y}px)`,
                transform: 'translate(-50%, -50%)',
              }}
            >
              {catSaying && (
                <div className="absolute -top-12 left-1/2 -translate-x-1/2 bg-white px-4 py-2 rounded-2xl shadow-lg whitespace-nowrap text-gray-800 font-medium">
                  {catSaying}
                  <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-3 h-3 bg-white rotate-45" />
                </div>
              )}
              <div className="text-7xl">🐱</div>
            </div>
          </div>
          <div className="p-3 border-t border-gray-100 bg-gray-50">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <span className="text-2xl">🐱</span>
                <span className="font-medium text-gray-700">角色1</span>
              </div>
              <div className="flex items-center space-x-3 text-sm text-gray-500">
                <span>x: {catPosition.x}</span>
                <span>y: {catPosition.y}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
