import { categoryOf } from '../utils/categories'

export default function CategoryChip({ categoryId }) {
  const category = categoryOf(categoryId)
  return (
    <span
      className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold text-white"
      style={{ backgroundColor: category.color }}
    >
      <span aria-hidden="true">{category.emoji}</span>
      {category.label}
    </span>
  )
}