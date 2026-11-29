import { computePanchang } from '../lib/panchang/engine'
import { buildDigest, buildHourly, buildAlert } from '../lib/panchang/message'
import { buildPlan } from '../lib/panchang/plan'
const p = computePanchang(2026, 11, 29, { name: 'Pune', lat: 18.5204, lng: 73.8567 })
console.log(buildDigest(p, 'https://divyadarshanam.org/panchang'))
console.log('\n-----\n')
console.log(buildHourly(p))
console.log('\n-----\n')
console.log(buildAlert(p, buildPlan(p)[5]))
