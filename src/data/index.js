import mongols from './civs/mongols.json'
import english from './civs/english.json'
import french from './civs/french.json'
import hre from './civs/hre.json'
import chinese from './civs/chinese.json'
import delhi from './civs/delhi.json'
import abbasid from './civs/abbasid.json'
import rus from './civs/rus.json'
import ottomans from './civs/ottomans.json'
import malians from './civs/malians.json'
import japanese from './civs/japanese.json'
import byzantines from './civs/byzantines.json'
import ayyubids from './civs/ayyubids.json'
import orderOfTheDragon from './civs/order-of-the-dragon.json'
import zhuXi from './civs/zhu-xi.json'
import jeanneDarc from './civs/jeanne-darc.json'

export const civs = [
  mongols,
  english,
  french,
  hre,
  chinese,
  delhi,
  abbasid,
  rus,
  ottomans,
  malians,
  japanese,
  byzantines,
  ayyubids,
  orderOfTheDragon,
  zhuXi,
  jeanneDarc,
]

export function getCivById(id) {
  return civs.find(c => c.id === id)
}
