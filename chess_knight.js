const knightMoves = function(start, target) {
  // Let's align the moves a knight can make on a chessboard
  const KNIGHT_MOVES = [
    [2, 1], [2, -1], [-2, 1], [-2, -1],
    [1, 2], [1, -2], [-1, 2], [-1, -2]
  ]
  //Saving the already visited squares to avoid loops
  
  const visitedSquares = new Set()
  //Once we reach a desired value we need to keep track of parent and child nodes to calculate the path to that value

  const parentMap = new Map()

  // We need a queue to implement BFS and arrange the nodes in the order we visit them
  const queue = [start]
  visitedSquares.add(`${start[0]},${start[1]}`)

  while (queue.length > 0) {
    // Remove the current node from the queue
    const currentNode = queue.shift()

    const [x, y] = currentNode

    // If the target is reached it means we can backtrack to find the path
    if (x === target[0] && y === target[1]) {
      let currentPos = target
      const path = []

      const startKey = `${start[0]},${start[1]}`

      // Up on looping backtrack until we reach the start position
      while (`${currentPos[0]},${currentPos[1]}` !== startKey) {

        // Add the currentPos to path
        path.push(currentPos)

        // convert the currentPos value to string to use as a key to get its parent from parentMap
        const parentKey = `${currentPos[0]},${currentPos[1]}`

        // The new currentPos will now be the parent
        currentPos = parentMap.get(parentKey);
      }
      
      // We now add the starting frame to the new path after the previous loop ends
      path.push(start)

      // Since the series ends at the beginning reverse it a final time before returning
      return path.reverse()
    }

    // Check all possible knight moves from the current position
    KNIGHT_MOVES.forEach(([a, b]) => {
      const newSquare = [(x + a), (y + b)]

      const [m, n] = newSquare

      // If the value of x or y is out of bounds ignore this move
      if (m < 0 || m > 7 || n < 0 || n > 7) {
        return
      }

      // If this square has already been visited and added to the queue ignore this move no need ot add it again
      if (visitedSquares.has(`${m},${n}`)) {
        return
      }

      // Once the target is reached, it is saved to the parentMap with its parent being the currentNode
      parentMap.set(`${m},${n}`, [x, y])

      // Add the new square to the queue and save it as visited
      queue.push(newSquare)
      visitedSquares.add(`${m},${n}`)
    })
  }
}

console.log(knightMoves([0,0], [7,7]))













