const knightMoves = function(start, target) {
  // Satrançta bir atın yapabileceği 8 hareket
  const KNIGHT_MOVES = [
    [2, 1], [2, -1], [-2, 1], [-2, -1],
    [1, 2], [1, -2], [-1, 2], [-1, -2]
  ]

  // Ziyaret edilen kareleri tekrar ziyaret edip döngüye girmemek için bir yere kaydetmek lazım
  const visitedSquares = new Set()

  // İstediğimiz değere ulaştıktan sonra pathi hesaplamak için o değere nerden ulaştığımızı yani parent ve child nodeları kaydetmemiz lazım
  const parentMap = new Map()

  // BFS yaptığımız için level level yani bu durumda hamle hamle kareleri hesaplamak için onları bir sıraya sokmamız lazım
  const queue = [start]
  visitedSquares.add(`${start[0]},${start[1]}`)

  while (queue.length > 0) {
    // Sıradan bir eleman çıkart
    const currentNode = queue.shift()

    const [x, y] = currentNode

    // Eğer target'a ulaşıldıysa en kısa yol bulunmuş demektir parentMap ile geriye dönerek yolu adım adım geri dön
    if (x === target[0] && y === target[1]) {
      let currentPos = target
      const path = []

      const startKey = `${start[0]},${start[1]}`

      // Döngü start değerine gelince durucak
      while (`${currentPos[0]},${currentPos[1]}` !== startKey) {

        // currentPos değerini path'a ekle
        path.push(currentPos)

        // currentPos değerini key olarak kullanıp parent elemana ulaşmak için string'e çevir
        const parentKey = `${currentPos[0]},${currentPos[1]}`

        // yeni currentPos değeri artık parent eleman
        currentPos = parentMap.get(parentKey);
      }
      
      // Döngü bittiğinde başlangıç karesi eklenmediği için burda ekle
      path.push(start)

      // Dizi sonda başa olduğu için ters çevirip gönder
      return path.reverse()
    }

    // Tüm muhtemel hamleleri kontrol et. Tahta dışına çıkmayan hamleleri queue'ye ekle
    KNIGHT_MOVES.forEach(([a, b]) => {
      const newSquare = [(x + a), (y + b)]

      const [m, n] = newSquare

      // Eğer x veya y değeri 0 dan küçük veya 7 den büyükse hamle tahta dışına çıkıyodur bu yüzden sıraya eklenmez
      if (m < 0 || m > 7 || n < 0 || n > 7) {
        return
      }

      // Eğer bu kare daha önce sıraya eklendiyse sıraya eklemeye gerek yok
      if (visitedSquares.has(`${m},${n}`)) {
        return
      }

      // Target değere ulaşınca en kısa yolu bulmak için childNode,parentNode şeklinde parentMap değişkenine kaydet
      parentMap.set(`${m},${n}`, [x, y])

      // Oynanabilir yeni hamleyi sıraya ekle ve ziyaret edilenler değişkenine kaydet
      queue.push(newSquare)
      visitedSquares.add(`${m},${n}`)
    })
  }
}

console.log(knightMoves([0,0], [7,7]))