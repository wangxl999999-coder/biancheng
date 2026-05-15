import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export interface User {
  id: string
  name: string
  avatar: string
  level: number
  exp: number
}

export interface Task {
  id: string
  title: string
  description: string
  type: 'scratch' | 'python' | 'javascript'
  difficulty: 1 | 2 | 3 | 4 | 5
  completed: boolean
  starterCode?: string
}

export interface SubChapter {
  id: string
  title: string
  tasks: Task[]
  unlocked: boolean
}

export interface Chapter {
  id: string
  title: string
  description: string
  icon: string
  subChapters: SubChapter[]
  unlocked: boolean
  progress: number
}

export interface Work {
  id: string
  title: string
  description: string
  author: string
  authorAvatar: string
  type: 'scratch' | 'python' | 'javascript'
  likes: number
  liked: boolean
  createdAt: string
  preview: string
  code?: string
}

export interface Skill {
  id: string
  name: string
  icon: string
  level: number
  maxLevel: number
  unlocked: boolean
  prerequisites: string[]
}

interface AppState {
  user: User
  courses: Chapter[]
  works: Work[]
  skills: Skill[]
  currentCode: string
  autoSave: boolean
  setCurrentCode: (code: string) => void
  toggleAutoSave: () => void
  completeTask: (taskId: string) => void
  likeWork: (workId: string) => void
  unlockSkill: (skillId: string) => void
  addWork: (work: Omit<Work, 'id'>) => void
}

const mockCourses: Chapter[] = [
  {
    id: '1',
    title: 'Scratch趣味编程',
    description: '适合6-10岁儿童，通过积木式编程学习编程基础',
    icon: '🎮',
    unlocked: true,
    progress: 35,
    subChapters: [
      {
        id: '1-1',
        title: '入门篇',
        unlocked: true,
        tasks: [
          { id: 't1', title: '你好，小猫！', description: '让小猫说"你好，世界！"', type: 'scratch', difficulty: 1, completed: true },
          { id: 't2', title: '会动的小猫', description: '让小猫在舞台上移动', type: 'scratch', difficulty: 1, completed: true },
          { id: 't3', title: '会变色的小猫', description: '让小猫切换不同造型', type: 'scratch', difficulty: 2, completed: false },
        ],
      },
      {
        id: '1-2',
        title: '进阶篇',
        unlocked: true,
        tasks: [
          { id: 't4', title: '接球游戏', description: '制作一个简单的接球小游戏', type: 'scratch', difficulty: 2, completed: false },
          { id: 't5', title: '打地鼠', description: '制作经典的打地鼠游戏', type: 'scratch', difficulty: 3, completed: false },
        ],
      },
    ],
  },
  {
    id: '2',
    title: 'Python编程基础',
    description: '适合10-14岁青少年，学习Python编程语言',
    icon: '🐍',
    unlocked: true,
    progress: 15,
    subChapters: [
      {
        id: '2-1',
        title: '入门篇',
        unlocked: true,
        tasks: [
          { id: 't6', title: '第一个Python程序', description: '打印"Hello, World!"', type: 'python', difficulty: 1, completed: true, starterCode: 'print("Hello, World!")' },
          { id: 't7', title: '变量与运算', description: '学习变量和基本数学运算', type: 'python', difficulty: 1, completed: false, starterCode: 'a = 10\nb = 5\nprint(a + b)' },
          { id: 't8', title: '条件判断', description: '学习if-else条件语句', type: 'python', difficulty: 2, completed: false, starterCode: 'age = 12\nif age >= 18:\n    print("成年")\nelse:\n    print("未成年")' },
        ],
      },
      {
        id: '2-2',
        title: '循环与列表',
        unlocked: false,
        tasks: [
          { id: 't9', title: 'for循环', description: '学习for循环的使用', type: 'python', difficulty: 2, completed: false },
          { id: 't10', title: '列表操作', description: '学习列表的基本操作', type: 'python', difficulty: 2, completed: false },
        ],
      },
    ],
  },
  {
    id: '3',
    title: 'JavaScript网页编程',
    description: '适合12岁以上，学习网页交互编程',
    icon: '🌐',
    unlocked: false,
    progress: 0,
    subChapters: [
      {
        id: '3-1',
        title: '入门篇',
        unlocked: false,
        tasks: [
          { id: 't11', title: '第一个JS程序', description: '在控制台输出信息', type: 'javascript', difficulty: 1, completed: false },
          { id: 't12', title: '变量与函数', description: '学习JavaScript函数', type: 'javascript', difficulty: 2, completed: false },
        ],
      },
    ],
  },
]

const mockWorks: Work[] = [
  {
    id: 'w1',
    title: '飞翔的小鸟',
    description: '一个有趣的Flappy Bird游戏复刻',
    author: '小明',
    authorAvatar: '👦',
    type: 'scratch',
    likes: 128,
    liked: false,
    createdAt: '2024-01-15',
    preview: '🐦',
  },
  {
    id: 'w2',
    title: '计算器',
    description: '用Python实现的简易计算器',
    author: '小红',
    authorAvatar: '👧',
    type: 'python',
    likes: 89,
    liked: true,
    createdAt: '2024-01-20',
    preview: '🧮',
  },
  {
    id: 'w3',
    title: '贪吃蛇',
    description: '经典贪吃蛇游戏',
    author: '编程小达人',
    authorAvatar: '🚀',
    type: 'javascript',
    likes: 256,
    liked: false,
    createdAt: '2024-02-01',
    preview: '🐍',
  },
  {
    id: 'w4',
    title: '打砖块',
    description: '经典打砖块游戏',
    author: '游戏设计师',
    authorAvatar: '🎮',
    type: 'scratch',
    likes: 167,
    liked: false,
    createdAt: '2024-02-10',
    preview: '🧱',
  },
]

const mockSkills: Skill[] = [
  { id: 's1', name: '顺序执行', icon: '📋', level: 3, maxLevel: 5, unlocked: true, prerequisites: [] },
  { id: 's2', name: '循环结构', icon: '🔄', level: 2, maxLevel: 5, unlocked: true, prerequisites: ['s1'] },
  { id: 's3', name: '条件判断', icon: '❓', level: 2, maxLevel: 5, unlocked: true, prerequisites: ['s1'] },
  { id: 's4', name: '变量使用', icon: '📦', level: 1, maxLevel: 5, unlocked: true, prerequisites: ['s1'] },
  { id: 's5', name: '函数定义', icon: '🔧', level: 0, maxLevel: 5, unlocked: false, prerequisites: ['s2', 's3'] },
  { id: 's6', name: '列表操作', icon: '📚', level: 0, maxLevel: 5, unlocked: false, prerequisites: ['s4'] },
  { id: 's7', name: '面向对象', icon: '🏗️', level: 0, maxLevel: 5, unlocked: false, prerequisites: ['s5', 's6'] },
  { id: 's8', name: '算法思维', icon: '🧠', level: 0, maxLevel: 5, unlocked: false, prerequisites: ['s7'] },
]

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      user: {
        id: '1',
        name: '编程小能手',
        avatar: '🌟',
        level: 5,
        exp: 2450,
      },
      courses: mockCourses,
      works: mockWorks,
      skills: mockSkills,
      currentCode: '',
      autoSave: true,

      setCurrentCode: (code: string) => set({ currentCode: code }),

      toggleAutoSave: () => set((state) => ({ autoSave: !state.autoSave })),

      completeTask: (taskId: string) =>
        set((state) => ({
          courses: state.courses.map((course) => ({
            ...course,
            subChapters: course.subChapters.map((sub) => ({
              ...sub,
              tasks: sub.tasks.map((task) =>
                task.id === taskId ? { ...task, completed: true } : task
              ),
            })),
          })),
        })),

      likeWork: (workId: string) =>
        set((state) => ({
          works: state.works.map((work) =>
            work.id === workId
              ? {
                  ...work,
                  liked: !work.liked,
                  likes: work.liked ? work.likes - 1 : work.likes + 1,
                }
              : work
          ),
        })),

      unlockSkill: (skillId: string) =>
        set((state) => ({
          skills: state.skills.map((skill) =>
            skill.id === skillId ? { ...skill, unlocked: true } : skill
          ),
        })),

      addWork: (work: Omit<Work, 'id'>) =>
        set((state) => ({
          works: [
            {
              ...work,
              id: `w${Date.now()}`,
            },
            ...state.works,
          ],
        })),
    }),
    {
      name: 'kids-coding-storage',
    }
  )
)
