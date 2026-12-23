import { useState } from 'react'
import { STORY_NODES } from '../data/storyData'

export function useStory() {
  const [nodeId, setNodeId] = useState(0)
  const [stepCount, setStepCount] = useState(1)

  const currentNode = STORY_NODES[nodeId]

  const chooseOption = (choiceNumber) => {
    const nextId =
      choiceNumber === 1 ? currentNode.choice1Next : currentNode.choice2Next

    if (nextId === null || nextId === undefined) return

    if (currentNode.isEnding) {
      restartStory()
      return
    }

    setNodeId(nextId)
    setStepCount((prev) => prev + 1)
  }

  const restartStory = () => {
    setNodeId(0)
    setStepCount(1)
  }

  return {
    currentNode,
    stepCount,
    chooseOption,
    restartStory,
  }
}
