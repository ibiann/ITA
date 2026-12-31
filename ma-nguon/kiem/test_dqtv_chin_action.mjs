import assert from 'node:assert/strict'
import { registerHooks } from 'node:module'
// Đọc thẳng mã app (chỉ nạp hàm, không ghi gì): DQTV_APP, mặc định ~/dqtv/dqtv-app
// Máy chưa cài lại gói theo tên mới @dqtv/* thì dùng gói cùng bản dưới tên cũ @dqa-ai-solutions/* (xem du-an/dqtv/ra-soat/DIEU-TRA-20-ACTION.md)
registerHooks({ resolve: (ten, ctx, tiep) => {
  try { return tiep(ten, ctx) } catch (e) { if (!ten.startsWith('@dqtv/')) throw e; return tiep(ten.replace('@dqtv/', '@dqa-ai-solutions/'), ctx) }
} })
const ham = `${process.env.DQTV_APP || process.env.HOME + '/dqtv/dqtv-app'}/core/processes/tasking/server/functions`
const incoming = await import(`${ham}/incoming-document.ts`)
const outgoing = await import(`${ham}/outgoing-document.ts`)

const calls = []
const io = { update: async (...args) => { calls.push(args) } }
const base = { docId: 'test-1', now: '2026-12-21T00:00:00Z', today: '2026-12-21' }
const cases = [
  [incoming.viewSecretContent, 'incomingDocument.secretContentViewed', 'clerk'],
  [incoming.viewSecretContentAsSigner, 'incomingDocument.secretContentViewed', 'signer'],
  [outgoing.viewOutgoingSecretContent, 'outgoingDocument.secretContentViewed', 'drafter'],
  [outgoing.viewOutgoingSecretContentAsSigner, 'outgoingDocument.secretContentViewed', 'signer'],
  [outgoing.viewSecretContentAsClerk, 'outgoingDocument.secretContentViewed', 'clerk'],
]
for (const [action, event, role] of cases) {
  assert.equal(await action.guard(base, {}), true)
  const result = await action.effect(base, {}, io)
  assert.equal(result[0].type, event)
  assert.equal(result[0].aggregate, base.docId)
  assert.equal(result[0].payload.as, role)
}
const reader = incoming.viewSecretContentAsReader
assert.equal(await reader.guard({ namedReaders: ['u1'], viewerActor: 'u1' }, {}), true)
assert.equal((await reader.guard({ namedReaders: ['u1'], viewerActor: 'u2' }, {})).ok, false)
assert.equal((await reader.guard({ namedReaders: [], viewerActor: 'u1' }, {})).ok, false)
const events = await reader.effect(base, {}, io)
assert.equal(events[0].type, 'incomingDocument.secretContentViewed')
assert.equal(events[0].payload.as, 'reader')
assert.equal(calls.length, 0)
const overdue = incoming.flagIncomingReceiptOverdue
assert.equal(await overdue.guard({ ...base, dueDate: '2026-12-20' }, {}), true)
assert.equal((await overdue.guard({ ...base, dueDate: '2026-12-21' }, {})).ok, false)
assert.equal((await overdue.guard({ ...base, dueDate: '2026-12-22' }, {})).ok, false)
assert.equal((await overdue.guard(base, {})).ok, false)
const late = await overdue.effect({ ...base, dueDate: '2026-12-20' }, {}, io)
assert.deepEqual(calls.pop(), ['test-1', { overdueAt: '2026-12-21' }])
assert.equal(late[0].type, 'incomingDocument.receiptOverdue')
const urgent = outgoing.flagUrgentAwaitingIssue
assert.equal(await urgent.guard(base, {}), true)
const notice = await urgent.effect(base, {}, io)
assert.deepEqual(calls.pop(), ['test-1', { urgentFlaggedAt: base.now }])
assert.equal(notice[0].type, 'outgoingDocument.urgentAwaitingIssue')
console.log('8 action: hiệu ứng xem mật, cổng quá hạn và thông báo khẩn đạt')
