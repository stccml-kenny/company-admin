import React from 'react'

export default function DesktopCreateDoc({
  editingDocId,
  setEditingDocId,
  docType,
  setDocType,
  docNumber,
  setDocNumber,
  documents,
  generateDocNumber,
  customers,
  selectedCustomerId,
  setSelectedCustomerId,
  issueDate,
  setIssueDate,
  dueDate,
  setDueDate,
  issuedBy,
  setIssuedBy,
  items,
  addItemRow,
  updateItem,
  removeItem,
  commonItemOptions,
  rawSubtotal,
  percentageNum,
  paymentPercentage,
  setPaymentPercentage,
  finalTotalAmount,
  paymentMethod,
  setPaymentMethod,
  paymentRemark,
  setPaymentRemark,
  docRemark,
  setDocRemark,
  handleSaveDocument,
  isLoading,
  setView
}) {
  const selectedCustomer = customers.find(c => String(c.id) === String(selectedCustomerId))

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-[#111111]">
            {editingDocId ? '編輯單據' : '建立新單據'}
          </h2>
          <p className="text-sm text-[#777777] mt-0.5">左側填寫項目與條款，右側即時預覽單據排版效果</p>
        </div>
        <button
          onClick={() => setView('documents')}
          className="px-4 py-2 min-h-[40px] rounded-xl text-xs font-semibold bg-[#F6F4EE] border border-[#BEB8AD] text-[#111111] hover:bg-[#EDE9DF]"
        >
          ← 返回單據列表
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* 左欄：單據編輯表單 */}
        <form
          onSubmit={handleSaveDocument}
          className="lg:col-span-6 bg-[#F6F4EE] border border-[#BEB8AD] rounded-2xl p-5 space-y-4"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-[#333333] mb-1">單據類型</label>
              <select
                value={docType}
                onChange={async (e) => {
                  const t = e.target.value
                  setDocType(t)
                  const newNum = await generateDocNumber(t, issueDate, documents, editingDocId)
                  setDocNumber(newNum)
                }}
                className="w-full px-3 py-2.5 min-h-[42px] rounded-xl bg-[#EDE9DF] border border-[#BEB8AD] text-sm text-[#111111]"
              >
                <option value="quotation">報價單 (Quotation)</option>
                <option value="invoice">發票 (Invoice)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#333333] mb-1">單號</label>
              <input
                type="text"
                value={docNumber}
                readOnly
                className="w-full px-3 py-2.5 min-h-[42px] rounded-xl bg-[#E6E1D7] border border-[#BEB8AD] text-sm font-mono text-[#333333]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-[#333333] mb-1">
                選擇客戶 <span className="text-rose-700">*</span>
              </label>
              <select
                value={selectedCustomerId}
                onChange={(e) => setSelectedCustomerId(e.target.value)}
                required
                className="w-full px-3 py-2.5 min-h-[42px] rounded-xl bg-[#EDE9DF] border border-[#BEB8AD] text-sm text-[#111111]"
              >
                <option value="">-- 請選擇客戶 --</option>
                {customers.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#333333] mb-1">發出人 (Issued By)</label>
              <input
                type="text"
                value={issuedBy}
                onChange={(e) => setIssuedBy(e.target.value)}
                placeholder="例如：經理 / 財務部"
                className="w-full px-3 py-2.5 min-h-[42px] rounded-xl bg-[#EDE9DF] border border-[#BEB8AD] text-sm text-[#111111]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-[#333333] mb-1">開立日期</label>
              <input
                type="date"
                value={issueDate}
                onChange={async (e) => {
                  const d = e.target.value
                  setIssueDate(d)
                  const newNum = await generateDocNumber(docType, d, documents, editingDocId)
                  setDocNumber(newNum)
                }}
                required
                className="w-full px-3 py-2.5 min-h-[42px] rounded-xl bg-[#EDE9DF] border border-[#BEB8AD] text-sm text-[#111111]"
              />
            </div>

            {docType === 'quotation' && (
              <div>
                <label className="block text-xs font-semibold text-[#333333] mb-1">到期日</label>
                <input
                  type="date"
                  value={dueDate}
                  onChange={(e) => setDueDate(e.target.value)}
                  className="w-full px-3 py-2.5 min-h-[42px] rounded-xl bg-[#EDE9DF] border border-[#BEB8AD] text-sm text-[#111111]"
                />
              </div>
            )}
          </div>

          {/* 項目明細 */}
          <div className="pt-2 border-t border-[#E6E1D7] space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-[#111111]">項目明細</h3>
              <button
                type="button"
                onClick={addItemRow}
                className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#111111] text-[#F6F4EE] hover:bg-[#333333]"
              >
                + 新增項目列
              </button>
            </div>

            {items.map((item, index) => (
              <div key={index} className="p-3.5 rounded-xl bg-[#E6E1D7]/70 border border-[#BEB8AD] space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-[#333333]">項目 #{index + 1}</span>
                  {items.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeItem(index)}
                      className="text-xs font-semibold text-rose-700 hover:underline"
                    >
                      移除
                    </button>
                  )}
                </div>

                {item.isCustom ? (
                  <div className="flex gap-2 items-start">
                    <textarea
                      placeholder="請手動輸入項目說明（支援換行）"
                      value={item.item_name}
                      onChange={(e) => updateItem(index, 'item_name', e.target.value)}
                      rows={2}
                      required
                      className="flex-1 p-2 rounded-xl bg-[#F6F4EE] border border-[#BEB8AD] text-xs text-[#111111]"
                    />
                    <button
                      type="button"
                      onClick={() => updateItem(index, 'isCustom', false)}
                      className="px-2.5 py-1.5 rounded-lg bg-[#EDE9DF] border border-[#BEB8AD] text-[11px] font-semibold shrink-0"
                    >
                      返回下拉
                    </button>
                  </div>
                ) : (
                  <div className="space-y-1.5">
                    <select
                      value={commonItemOptions.some(opt => opt.name === item.item_name) ? item.item_name : ''}
                      onChange={(e) => {
                        if (e.target.value === '__custom__') {
                          updateItem(index, 'isCustom', true)
                        } else {
                          updateItem(index, 'item_name', e.target.value)
                        }
                      }}
                      className="w-full px-2.5 py-2 rounded-xl bg-[#F6F4EE] border border-[#BEB8AD] text-xs text-[#111111]"
                    >
                      <option value="">-- 選擇常用項目或自訂 --</option>
                      {commonItemOptions.map(opt => (
                        <option key={opt.id} value={opt.name}>{opt.name}</option>
                      ))}
                      <option value="__custom__">✏️ 自訂輸入...</option>
                    </select>
                    {!commonItemOptions.some(opt => opt.name === item.item_name) && (
                      <input
                        type="text"
                        placeholder="或直接輸入項目說明..."
                        value={item.item_name}
                        onChange={(e) => updateItem(index, 'item_name', e.target.value)}
                        required
                        className="w-full px-2.5 py-2 rounded-xl bg-[#F6F4EE] border border-[#BEB8AD] text-xs text-[#111111]"
                      />
                    )}
                  </div>
                )}

                <div className="grid grid-cols-3 gap-2">
                  <div>
                    <label className="block text-[11px] text-[#777777] mb-0.5">數量</label>
                    <input
                      type="number"
                      min="1"
                      value={item.quantity}
                      onChange={(e) => updateItem(index, 'quantity', e.target.value)}
                      className="w-full px-2.5 py-1.5 rounded-lg bg-[#F6F4EE] border border-[#BEB8AD] text-xs tabular-nums"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] text-[#777777] mb-0.5">堂數 / 次數</label>
                    <input
                      type="number"
                      min="1"
                      value={item.sessions}
                      onChange={(e) => updateItem(index, 'sessions', e.target.value)}
                      className="w-full px-2.5 py-1.5 rounded-lg bg-[#F6F4EE] border border-[#BEB8AD] text-xs tabular-nums"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] text-[#777777] mb-0.5">單價 (HK$)</label>
                    <input
                      type="number"
                      step="0.01"
                      value={item.unit_price}
                      onChange={(e) => updateItem(index, 'unit_price', e.target.value)}
                      className="w-full px-2.5 py-1.5 rounded-lg bg-[#F6F4EE] border border-[#BEB8AD] text-xs font-bold tabular-nums"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* 付款條件與備註 */}
          <div className="pt-2 border-t border-[#E6E1D7] grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-[#333333] mb-1">收款比例 (%)</label>
              <input
                type="number"
                min="1"
                max="100"
                value={paymentPercentage}
                onChange={(e) => setPaymentPercentage(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-[#EDE9DF] border border-[#BEB8AD] text-sm tabular-nums"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#333333] mb-1">付款方式</label>
              <input
                type="text"
                value={paymentMethod}
                onChange={(e) => setPaymentMethod(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-[#EDE9DF] border border-[#BEB8AD] text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#333333] mb-1">付款備註</label>
            <input
              type="text"
              value={paymentRemark}
              onChange={(e) => setPaymentRemark(e.target.value)}
              placeholder="例如：訂金 50%、銀行帳號..."
              className="w-full px-3 py-2 rounded-xl bg-[#EDE9DF] border border-[#BEB8AD] text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#333333] mb-1">單據備註</label>
            <textarea
              rows={2}
              value={docRemark}
              onChange={(e) => setDocRemark(e.target.value)}
              placeholder="其他條款或備註..."
              className="w-full px-3 py-2 rounded-xl bg-[#EDE9DF] border border-[#BEB8AD] text-sm"
            />
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-3 min-h-[46px] rounded-xl text-sm font-bold bg-blue-600 hover:bg-blue-700 text-[#F6F4EE] transition-colors disabled:opacity-50"
          >
            {isLoading ? '⏳ 儲存中...' : (editingDocId ? '💾 更新單據' : '✅ 儲存並建立單據')}
          </button>
        </form>

        {/* 右欄：即時單據排版預覽 */}
        <div className="lg:col-span-6 lg:sticky lg:top-6 bg-[#F6F4EE] border border-[#BEB8AD] rounded-2xl p-6 space-y-5 shadow-sm">
          <div className="flex items-start justify-between border-b-2 border-[#111111] pb-4">
            <div>
              <span className={`inline-block text-[11px] font-bold px-2.5 py-0.5 rounded-full mb-1.5 ${
                docType === 'quotation'
                  ? 'bg-blue-500/15 text-blue-800 border border-blue-600/30'
                  : 'bg-emerald-500/15 text-emerald-800 border border-emerald-600/30'
              }`}>
                即時預覽 • {docType === 'quotation' ? 'QUOTATION 報價單' : 'INVOICE 發票'}
              </span>
              <h3 className="text-xl font-bold text-[#111111]">
                {docType === 'quotation' ? '報價單' : '發票'} {docNumber || '—'}
              </h3>
            </div>
            <div className="text-right text-xs text-[#333333] space-y-0.5">
              <p>開立日期：<span className="font-semibold tabular-nums">{issueDate || '—'}</span></p>
              {docType === 'quotation' && dueDate && (
                <p>有效至：<span className="font-semibold tabular-nums">{dueDate}</span></p>
              )}
              {issuedBy && <p>發出人：<span className="font-semibold">{issuedBy}</span></p>}
            </div>
          </div>

          {/* 客戶資訊區 */}
          <div className="p-3.5 rounded-xl bg-[#EDE9DF] border border-[#BEB8AD] text-xs space-y-1">
            <p className="text-[#777777] font-semibold uppercase tracking-wider text-[10px]">客戶資料 (Bill To)</p>
            {selectedCustomer ? (
              <>
                <p className="text-sm font-bold text-[#111111]">{selectedCustomer.name}</p>
                {selectedCustomer.contact_person && <p className="text-[#333333]">聯絡人：{selectedCustomer.contact_person}</p>}
                {(selectedCustomer.phone || selectedCustomer.email) && (
                  <p className="text-[#333333]">
                    {selectedCustomer.phone} {selectedCustomer.email && `| ${selectedCustomer.email}`}
                  </p>
                )}
                {selectedCustomer.address && <p className="text-[#777777]">{selectedCustomer.address}</p>}
              </>
            ) : (
              <p className="text-[#777777] italic">尚未選擇客戶...</p>
            )}
          </div>

          {/* 明細表格預覽 */}
          <div className="border border-[#BEB8AD] rounded-xl overflow-hidden">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-[#E6E1D7] text-[#333333] font-semibold border-b border-[#BEB8AD]">
                  <th className="py-2 px-3">項目說明</th>
                  <th className="py-2 px-2 text-center">數量×堂數</th>
                  <th className="py-2 px-2 text-right">單價</th>
                  <th className="py-2 px-3 text-right">小計</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E6E1D7]">
                {items.map((it, i) => {
                  const rowTotal = (Number(it.quantity) || 0) * (Number(it.sessions) || 1) * (Number(it.unit_price) || 0)
                  return (
                    <tr key={i}>
                      <td className="py-2.5 px-3 text-[#111111] whitespace-pre-line">
                        {it.item_name || <span className="text-[#BEB8AD]">（未輸入項目）</span>}
                      </td>
                      <td className="py-2.5 px-2 text-center tabular-nums text-[#333333]">
                        {it.quantity} × {it.sessions}
                      </td>
                      <td className="py-2.5 px-2 text-right tabular-nums text-[#333333]">
                        ${Number(it.unit_price || 0).toFixed(2)}
                      </td>
                      <td className="py-2.5 px-3 text-right font-bold tabular-nums text-[#111111]">
                        ${rowTotal.toFixed(2)}
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>

          {/* 總計區塊 */}
          <div className="p-4 rounded-xl bg-[#E6E1D7] border border-[#BEB8AD] space-y-1.5 text-sm">
            <div className="flex justify-between text-xs text-[#333333]">
              <span>項目總額 (Subtotal)</span>
              <span className="font-semibold tabular-nums">HK$ {Number(rawSubtotal || 0).toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-xs text-[#333333]">
              <span>本次應收比例 ({percentageNum}%)</span>
              <span className="font-semibold tabular-nums">{percentageNum}%</span>
            </div>
            <div className="flex justify-between text-base font-bold text-[#111111] pt-2 border-t border-[#BEB8AD]">
              <span>應付總額 (Total)</span>
              <span className="text-emerald-700 tabular-nums">HK$ {Number(finalTotalAmount || 0).toFixed(2)}</span>
            </div>
          </div>

          {(paymentMethod || paymentRemark || docRemark) && (
            <div className="text-xs text-[#333333] space-y-1 pt-2 border-t border-[#E6E1D7]">
              {paymentMethod && <p><span className="font-semibold">付款方式：</span>{paymentMethod}</p>}
              {paymentRemark && <p><span className="font-semibold">付款備註：</span>{paymentRemark}</p>}
              {docRemark && <p className="whitespace-pre-line"><span className="font-semibold">單據備註：</span>{docRemark}</p>}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
