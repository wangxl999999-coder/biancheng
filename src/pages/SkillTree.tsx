import { useState } from 'react'
import { Lock, CheckCircle2, Star, Trophy, Award, Zap, Target } from 'lucide-react'
import { useAppStore } from '@/store'
import { cn } from '@/lib/utils'

const skillNodes = [
  {
    id: 'level1',
    title: '基础入门',
    level: 1,
    skills: [
      { id: 's1', name: '顺序执行', icon: '📋', progress: 80, unlocked: true },
      { id: 's2', name: '简单输出', icon: '💬', progress: 100, unlocked: true },
      { id: 's3', name: '变量概念', icon: '📦', progress: 60, unlocked: true },
    ],
  },
  {
    id: 'level2',
    title: '控制结构',
    level: 2,
    skills: [
      { id: 's4', name: '条件判断', icon: '❓', progress: 40, unlocked: true },
      { id: 's5', name: '循环结构', icon: '🔄', progress: 30, unlocked: true },
      { id: 's6', name: '嵌套逻辑', icon: '🎯', progress: 0, unlocked: false },
    ],
  },
  {
    id: 'level3',
    title: '数据处理',
    level: 3,
    skills: [
      { id: 's7', name: '列表操作', icon: '📚', progress: 0, unlocked: false },
      { id: 's8', name: '函数定义', icon: '🔧', progress: 0, unlocked: false },
      { id: 's9', name: '参数传递', icon: '📨', progress: 0, unlocked: false },
    ],
  },
  {
    id: 'level4',
    title: '高级编程',
    level: 4,
    skills: [
      { id: 's10', name: '面向对象', icon: '🏗️', progress: 0, unlocked: false },
      { id: 's11', name: '算法思维', icon: '🧠', progress: 0, unlocked: false },
      { id: 's12', name: '项目实战', icon: '🚀', progress: 0, unlocked: false },
    ],
  },
]

const achievements = [
  { id: 'a1', name: '编程新手', icon: '🌱', desc: '完成第一个任务', unlocked: true },
  { id: 'a2', name: '代码达人', icon: '💻', desc: '完成10个代码任务', unlocked: true },
  { id: 'a3', name: '创意大师', icon: '🎨', desc: '发布3个作品', unlocked: true },
  { id: 'a4', name: '坚持不懈', icon: '🔥', desc: '连续学习7天', unlocked: false },
  { id: 'a5', name: '社区明星', icon: '⭐', desc: '获得100个赞', unlocked: false },
  { id: 'a6', name: '编程大师', icon: '👑', desc: '完成所有技能', unlocked: false },
]

export default function SkillTree() {
  const user = useAppStore((state) => state.user)
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null)

  const totalSkills = skillNodes.reduce((acc, level) => acc + level.skills.length, 0)
  const unlockedSkills = skillNodes.reduce(
    (acc, level) => acc + level.skills.filter((s) => s.unlocked).length,
    0
  )
  const totalProgress = skillNodes.reduce(
    (acc, level) => acc + level.skills.reduce((a, s) => a + s.progress, 0),
    0
  ) / totalSkills

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-800 mb-2 flex items-center space-x-3">
          <Trophy className="text-yellow-500" />
          <span>技能树</span>
        </h1>
        <p className="text-gray-500">追踪你的编程学习进度，解锁新的技能节点</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl p-6 text-white">
          <div className="flex items-center justify-between mb-4">
            <Star size={28} />
            <span className="text-3xl font-bold">{Math.round(totalProgress)}%</span>
          </div>
          <div className="text-lg font-semibold">总体进度</div>
          <div className="text-blue-100 text-sm">继续努力！</div>
        </div>

        <div className="bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl p-6 text-white">
          <div className="flex items-center justify-between mb-4">
            <CheckCircle2 size={28} />
            <span className="text-3xl font-bold">{unlockedSkills}</span>
          </div>
          <div className="text-lg font-semibold">已解锁技能</div>
          <div className="text-green-100 text-sm">共 {totalSkills} 个技能</div>
        </div>

        <div className="bg-gradient-to-br from-purple-500 to-violet-600 rounded-2xl p-6 text-white">
          <div className="flex items-center justify-between mb-4">
            <Award size={28} />
            <span className="text-3xl font-bold">{user.level}</span>
          </div>
          <div className="text-lg font-semibold">当前等级</div>
          <div className="text-purple-100 text-sm">经验值 {user.exp}</div>
        </div>

        <div className="bg-gradient-to-br from-orange-500 to-red-500 rounded-2xl p-6 text-white">
          <div className="flex items-center justify-between mb-4">
            <Zap size={28} />
            <span className="text-3xl font-bold">23</span>
          </div>
          <div className="text-lg font-semibold">连续学习</div>
          <div className="text-orange-100 text-sm">保持这个势头！</div>
        </div>
      </div>

      <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
        <h2 className="text-xl font-bold text-gray-800 mb-8 flex items-center space-x-2">
          <Target className="text-blue-500" />
          <span>编程技能树</span>
        </h2>

        <div className="relative">
          {skillNodes.map((level, levelIndex) => (
            <div key={level.id} className="mb-8 last:mb-0">
              <div className="flex items-center mb-4">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center text-white font-bold text-sm">
                  {level.level}
                </div>
                <h3 className="ml-3 text-lg font-bold text-gray-800">{level.title}</h3>
                <div className="ml-4 flex-1 h-px bg-gradient-to-r from-gray-200 to-transparent" />
              </div>

              <div className="flex justify-start gap-6 ml-12">
                {level.skills.map((skill, skillIndex) => (
                  <div
                    key={skill.id}
                    className="relative"
                    onClick={() => setSelectedSkill(selectedSkill === skill.id ? null : skill.id)}
                  >
                    {skillIndex < level.skills.length - 1 && (
                      <div className="absolute top-1/2 left-full w-6 h-0.5 bg-gray-200 -translate-y-1/2 z-0" />
                    )}

                    <div
                      className={cn(
                        'relative w-28 h-28 rounded-2xl flex flex-col items-center justify-center cursor-pointer transition-all duration-300 z-10',
                        skill.unlocked
                          ? 'bg-gradient-to-br from-blue-50 to-purple-50 border-2 border-blue-200 hover:shadow-lg hover:scale-105'
                          : 'bg-gray-100 border-2 border-gray-200 opacity-60'
                      )}
                    >
                      {!skill.unlocked && (
                        <div className="absolute inset-0 flex items-center justify-center bg-gray-200/50 rounded-2xl">
                          <Lock size={24} className="text-gray-400" />
                        </div>
                      )}
                      <span className="text-3xl mb-1">{skill.icon}</span>
                      <span className="text-xs font-medium text-gray-700 text-center px-2">
                        {skill.name}
                      </span>
                      {skill.unlocked && skill.progress > 0 && (
                        <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-20 h-2 bg-gray-200 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-gradient-to-r from-green-400 to-emerald-500 transition-all duration-500"
                            style={{ width: `${skill.progress}%` }}
                          />
                        </div>
                      )}
                    </div>

                    {selectedSkill === skill.id && (
                      <div className="absolute top-full left-1/2 -translate-x-1/2 mt-4 w-48 bg-white rounded-xl shadow-lg border border-gray-200 p-4 z-20">
                        <div className="text-center">
                          <span className="text-2xl">{skill.icon}</span>
                          <h4 className="font-bold text-gray-800 mt-2">{skill.name}</h4>
                          <p className="text-sm text-gray-500 mt-1">
                            进度: {skill.progress}%
                          </p>
                          <div className="mt-2 h-2 bg-gray-100 rounded-full overflow-hidden">
                            <div
                              className="h-full bg-gradient-to-r from-blue-500 to-purple-500"
                              style={{ width: `${skill.progress}%` }}
                            />
                          </div>
                          {skill.progress === 100 && (
                            <div className="mt-2 text-green-600 text-sm font-medium">
                              ✓ 已精通
                            </div>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {levelIndex < skillNodes.length - 1 && (
                <div className="flex justify-center my-4">
                  <div className="w-0.5 h-8 bg-gradient-to-b from-gray-300 to-gray-200" />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
        <h2 className="text-xl font-bold text-gray-800 mb-6 flex items-center space-x-2">
          <Award className="text-yellow-500" />
          <span>成就徽章</span>
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {achievements.map((achievement) => (
            <div
              key={achievement.id}
              className={cn(
                'text-center p-4 rounded-xl transition-all',
                achievement.unlocked
                  ? 'bg-gradient-to-br from-yellow-50 to-orange-50 border-2 border-yellow-200 hover:shadow-md'
                  : 'bg-gray-50 border-2 border-gray-200 opacity-50'
              )}
            >
              <div className="text-4xl mb-2">
                {achievement.unlocked ? achievement.icon : '🔒'}
              </div>
              <div className="font-medium text-gray-800 text-sm">{achievement.name}</div>
              <div className="text-xs text-gray-500 mt-1">{achievement.desc}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 rounded-2xl p-8 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold mb-2">等级进度</h2>
            <p className="text-white/80">距离下一级还需要 {(user.level + 1) * 500 - user.exp} 经验值</p>
          </div>
          <div className="text-right">
            <div className="text-5xl font-bold">Lv.{user.level}</div>
            <div className="text-white/60 text-sm">编程小能手</div>
          </div>
        </div>
        <div className="mt-6">
          <div className="flex justify-between text-sm mb-2">
            <span>经验值</span>
            <span>{user.exp} / {(user.level + 1) * 500}</span>
          </div>
          <div className="h-4 bg-white/20 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-yellow-400 to-orange-400 rounded-full transition-all duration-500"
              style={{ width: `${((user.exp - user.level * 500) / 500) * 100}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  )
}
