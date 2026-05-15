import { useState, useEffect, useCallback, useRef } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import {
  ArrowLeft,
  Play,
  Save,
  Download,
  Share2,
  RotateCcw,
  Terminal,
  Copy,
  Check,
  Sparkles,
} from 'lucide-react'
import { useAppStore } from '@/store'
import { cn } from '@/lib/utils'

export default function CodeEditor() {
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

  const [code, setCode] = useState(task?.starterCode || '')
  const [output, setOutput] = useState<string[]>([])
  const [isRunning, setIsRunning] = useState(false)
  const [saved, setSaved] = useState(false)
  const [showCopied, setShowCopied] = useState(false)
  const [activeTab, setActiveTab] = useState<'output' | 'hint'>('output')
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  useEffect(() => {
    if (autoSave && code) {
      const timer = setTimeout(() => {
        setSaved(true)
        setTimeout(() => setSaved(false), 2000)
      }, 1000)
      return () => clearTimeout(timer)
    }
  }, [code, autoSave])

  const runCode = useCallback(() => {
    setIsRunning(true)
    setOutput([])

    const logs: string[] = []
    const originalLog = console.log
    console.log = (...args) => {
      logs.push(args.map((a) => String(a)).join(' '))
    }

    try {
      if (task?.type === 'python') {
        runPython(code, logs)
      } else {
        new Function(code)()
      }

      setTimeout(() => {
        setOutput(logs.length > 0 ? logs : ['✅ 代码执行成功，没有输出'])
        setIsRunning(false)
      }, 500)
    } catch (error) {
      setOutput(['❌ 错误:', String(error)])
      setIsRunning(false)
    } finally {
      console.log = originalLog
    }
  }, [code, task])

  const runPython = (code: string, logs: string[]) => {
    const printRegex = /print\s*\((.*?)\)/g
    let match
    while ((match = printRegex.exec(code)) !== null) {
      try {
        const content = match[1].trim()
        if (content.startsWith('"') || content.startsWith("'")) {
          logs.push(content.slice(1, -1))
        } else {
          const result = eval(content)
          logs.push(String(result))
        }
      } catch (e) {
        logs.push(String(match[1]))
      }
    }

    try {
      const lines = code.split('\n').filter((l) => !l.trim().startsWith('#') && l.trim())
      let vars: Record<string, any> = {}
      lines.forEach((line) => {
        line = line.trim()
        if (line.includes('=') && !line.includes('==')) {
          const [name, value] = line.split('=').map((s) => s.trim())
          try {
            vars[name] = eval(value)
          } catch (e) {
            vars[name] = value.replace(/['"]/g, '')
          }
        }
      })
    } catch (e) {
    }
  }

  const resetCode = useCallback(() => {
    setCode(task?.starterCode || '')
    setOutput([])
  }, [task])

  const copyCode = useCallback(() => {
    navigator.clipboard.writeText(code)
    setShowCopied(true)
    setTimeout(() => setShowCopied(false), 2000)
  }, [code])

  if (!task) {
    return <div className="text-center py-12 text-gray-500">任务不存在</div>
  }

  const isPython = task.type === 'python'
  const language = isPython ? 'Python' : 'JavaScript'
  const themeColor = isPython ? 'from-blue-500 to-yellow-500' : 'from-yellow-400 to-orange-500'

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between bg-white rounded-xl p-4 shadow-sm border border-gray-100">
        <div className="flex items-center space-x-4">
          <Link to="/courses" className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
            <ArrowLeft size={24} className="text-gray-600" />
          </Link>
          <div>
            <div className="flex items-center space-x-2">
              <h1 className="text-xl font-bold text-gray-800">{task.title}</h1>
              <span
                className={cn(
                  'px-3 py-1 rounded-full text-sm font-medium text-white bg-gradient-to-r',
                  themeColor
                )}
              >
                {language}
              </span>
            </div>
            <p className="text-gray-500 text-sm">{task.description}</p>
          </div>
        </div>
        <div className="flex items-center space-x-3">
          <div className="flex items-center space-x-2 text-sm">
            {saved && (
              <span className="text-green-600 flex items-center space-x-1">
                <Check size={14} />
                <span>已自动保存</span>
              </span>
            )}
          </div>
          <button
            onClick={resetCode}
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
        <div className="col-span-7 bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden flex flex-col">
          <div className="p-3 border-b border-gray-100 flex items-center justify-between bg-gray-50">
            <div className="flex items-center space-x-2">
              <Sparkles size={18} className="text-purple-500" />
              <span className="font-bold text-gray-700">代码编辑器</span>
            </div>
            <div className="flex items-center space-x-2">
              <button
                onClick={copyCode}
                className="flex items-center space-x-1 px-3 py-1.5 rounded-lg text-sm bg-gray-100 text-gray-600 hover:bg-gray-200 transition-colors"
              >
                {showCopied ? <Check size={14} /> : <Copy size={14} />}
                <span>{showCopied ? '已复制' : '复制'}</span>
              </button>
              <button
                onClick={() => {
                  const blob = new Blob([code], { type: 'text/plain' })
                  const url = URL.createObjectURL(blob)
                  const a = document.createElement('a')
                  a.href = url
                  a.download = `code.${isPython ? 'py' : 'js'}`
                  a.click()
                }}
                className="flex items-center space-x-1 px-3 py-1.5 rounded-lg text-sm bg-gray-100 text-gray-600 hover:bg-gray-200 transition-colors"
              >
                <Download size={14} />
                <span>下载</span>
              </button>
            </div>
          </div>

          <div className="flex-1 relative">
            <div className="absolute inset-0 flex">
              <div className="w-12 bg-gray-50 border-r border-gray-100 py-4 text-right pr-3 select-none">
                {code.split('\n').map((_, i) => (
                  <div key={i} className="text-sm text-gray-400 leading-6 font-mono">
                    {i + 1}
                  </div>
                ))}
              </div>
              <textarea
                ref={textareaRef}
                value={code}
                onChange={(e) => setCode(e.target.value)}
                className="flex-1 p-4 font-mono text-sm resize-none focus:outline-none bg-gray-900 text-gray-100"
                style={{ tabSize: 4 }}
                spellCheck={false}
                placeholder={`在此输入${language}代码...`}
              />
            </div>
          </div>

          <div className="p-3 border-t border-gray-100">
            <button
              onClick={runCode}
              disabled={isRunning}
              className={cn(
                'w-full flex items-center justify-center space-x-2 py-3 rounded-xl font-bold text-white transition-all',
                isRunning
                  ? 'bg-gray-400'
                  : `bg-gradient-to-r ${themeColor} shadow-lg hover:shadow-xl`
              )}
            >
              <Play size={20} />
              <span>{isRunning ? '运行中...' : '运行代码'}</span>
            </button>
          </div>
        </div>

        <div className="col-span-5 flex flex-col space-y-4">
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden flex-1 flex flex-col">
            <div className="p-3 border-b border-gray-100 flex items-center space-x-2 bg-gray-50">
              <button
                onClick={() => setActiveTab('output')}
                className={cn(
                  'flex items-center space-x-2 px-3 py-1.5 rounded-lg font-medium transition-colors',
                  activeTab === 'output'
                    ? 'bg-white text-gray-800 shadow-sm'
                    : 'text-gray-500 hover:text-gray-700'
                )}
              >
                <Terminal size={16} />
                <span>输出</span>
              </button>
              <button
                onClick={() => setActiveTab('hint')}
                className={cn(
                  'flex items-center space-x-2 px-3 py-1.5 rounded-lg font-medium transition-colors',
                  activeTab === 'hint'
                    ? 'bg-white text-gray-800 shadow-sm'
                    : 'text-gray-500 hover:text-gray-700'
                )}
              >
                <Sparkles size={16} />
                <span>提示</span>
              </button>
            </div>

            <div className="flex-1 p-4 overflow-y-auto">
              {activeTab === 'output' ? (
                <div className="space-y-1 font-mono text-sm">
                  {output.length === 0 ? (
                    <div className="text-gray-400 text-center py-8">
                      <Terminal size={48} className="mx-auto mb-3 opacity-50" />
                      <p>运行代码查看输出</p>
                    </div>
                  ) : (
                    output.map((line, i) => (
                      <div
                        key={i}
                        className={cn(
                          'py-1 px-2 rounded',
                          line.startsWith('❌')
                            ? 'bg-red-50 text-red-600'
                            : line.startsWith('✅')
                            ? 'bg-green-50 text-green-600'
                            : 'text-gray-700'
                        )}
                      >
                        {line}
                      </div>
                    ))
                  )}
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="bg-blue-50 rounded-xl p-4 border border-blue-100">
                    <h4 className="font-bold text-blue-800 mb-2">💡 学习提示</h4>
                    <ul className="space-y-2 text-blue-700 text-sm">
                      <li>• 仔细阅读任务要求</li>
                      <li>• 使用 print() 函数输出内容</li>
                      <li>• 注意代码的缩进和语法</li>
                      <li>• 可以多次尝试，不要怕出错</li>
                    </ul>
                  </div>

                  <div className="bg-yellow-50 rounded-xl p-4 border border-yellow-100">
                    <h4 className="font-bold text-yellow-800 mb-2">📚 示例代码</h4>
                    <pre className="bg-white rounded-lg p-3 text-sm font-mono text-yellow-800 overflow-x-auto">
{isPython ? `# 打印 Hello World
print("Hello, World!")

# 变量计算
a = 10
b = 5
print(a + b)` : `// 打印 Hello World
console.log("Hello, World!")

// 变量计算
let a = 10
let b = 5
console.log(a + b)`}
                    </pre>
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
            <h3 className="font-bold text-gray-800 mb-3 flex items-center space-x-2">
              <span>📋</span>
              <span>任务要求</span>
            </h3>
            <div className="bg-gray-50 rounded-lg p-4">
              <p className="text-gray-600">{task.description}</p>
              <div className="mt-3 flex items-center space-x-2">
                <span className="text-sm text-gray-500">难度:</span>
                <span className="text-yellow-500">{'⭐'.repeat(task.difficulty)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
