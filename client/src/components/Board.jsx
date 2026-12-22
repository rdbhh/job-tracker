import { DndContext, DragOverlay, MouseSensor, TouchSensor, pointerWithin, useSensor, useSensors } from '@dnd-kit/core'
import { useState } from 'react'
import { STAGES } from '../stages'
import Folder from './Folder'
import { CardFace } from './JobCard'

export default function Board({ jobs, filtered, onMove, onOpen }) {
  const [dragged, setDragged] = useState(null)

  const sensors = useSensors(
    // Move 6px before a drag starts, so a simple click still opens the card.
    useSensor(MouseSensor, { activationConstraint: { distance: 6 } }),
    // On a phone, press for a moment first, so swiping still scrolls the page.
    useSensor(TouchSensor, { activationConstraint: { delay: 220, tolerance: 8 } }),
  )

  function handleDragEnd({ over }) {
    // "over" is the folder under the pointer, or null if the card was dropped outside.
    if (over && dragged) onMove(dragged, over.id)
    setDragged(null)
  }

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={pointerWithin}
      onDragStart={({ active }) => setDragged(active.data.current.job)}
      onDragEnd={handleDragEnd}
      onDragCancel={() => setDragged(null)}
    >
      <main className="flex grow gap-4 overflow-x-auto px-5 pb-8 md:px-8">
        {STAGES.map((stage) => (
          <Folder
            key={stage.id}
            stage={stage}
            jobs={jobs.filter((job) => job.status === stage.id)}
            filtered={filtered}
            onOpen={onOpen}
          />
        ))}
      </main>
      <DragOverlay>{dragged && <CardFace job={dragged} lifted />}</DragOverlay>
    </DndContext>
  )
}
