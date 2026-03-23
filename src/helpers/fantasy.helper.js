export function americanToDecimal (usOdd) {
  let res = 0
  if (usOdd > 0) {
    res = (usOdd / 100) + 1
  } else {
    res = (100 / Math.abs(usOdd)) + 1
  }
  return Number(res).toFixed(2)
}
export function decimalToAmerican (decimalOdd) {
  if (decimalOdd >= 2) {
    return Math.round((decimalOdd - 1) * 100)
  } else {
    return Math.round(-100 / (decimalOdd - 1))
  }
}

function pickIncreasingUsOdds (data) {
  let lastDp3 = -Infinity
  const result = []

  for (const { value, odds } of data) {
    const selected = odds.find(o => Number(o.dp3) > lastDp3)
    if (!selected) break

    result.push({ value, ...selected })
    lastDp3 = Number(selected.dp3)
  }

  return result
}

export function transformOddDetails (oddDetails) {
  if (!Array.isArray(oddDetails)) return []

  // 1️⃣ Group by value
  const grouped = {}

  for (const item of oddDetails) {
    const value = Number(item.value)
    if (!grouped[value]) {
      grouped[value] = { value, odds: [] }
    }
    grouped[value].odds.push(item)
  }

  // 2️⃣ Sort values + odds ONCE
  const groupedSorted = Object.values(grouped)
    .sort((a, b) => a.value - b.value)
    .map(group => ({
      ...group,
      odds: group.odds.sort(
        (a, b) => Number(b.dp3) - Number(a.dp3)
      )
    }))

  // 3️⃣ Pick increasing dp3 chain
  const picked = pickIncreasingUsOdds(groupedSorted)

  // 4️⃣ Final shape (unchanged output)
  const finalMap = {}

  for (const item of picked) {
    const value = item.value
    const type = item.type?.toLowerCase()

    if (!finalMap[value]) {
      finalMap[value] = { value, odds: {} }
    }

    finalMap[value].odds[type] = {
      ...item,
      us: item.us ?? null,
      dp3: item.dp3 ?? null

    }
  }

  return Object.values(finalMap).sort(
    (a, b) => a.value - b.value
  )
}
