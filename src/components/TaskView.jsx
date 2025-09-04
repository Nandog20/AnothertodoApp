import { PencilSquareIcon, TrashIcon} from '@heroicons/react/24/outline'


export default function TaskView({item, onDelete, onEdit, changeState  }) {
  

  return (
    <div className={`flex justify-between text-xl font-semibold p-4 border border-gray-300 rounded-lg ${item.finished === true ? 'bg-green-300' : 'bg-white' } `}>
                <input type="checkbox" checked={item.finished} onChange={event=>changeState(item.id, event)} />
                <li>{item.value}</li>
                <div className="flex gap-5">
                <button className="cursor-pointer" onClick={()=>onEdit(item.id)}><PencilSquareIcon  className="h-8 w-8 text-blue-600"/></button>
                <button className="cursor-pointer" onClick={()=>onDelete(item.id)}><TrashIcon className="h-8 w-8 text-red-500"/></button>
                </div>
    </div>
  )
}
