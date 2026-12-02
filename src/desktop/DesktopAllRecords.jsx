import React, { useState, useEffect } from 'react'
import { incomeCategories, expenseCategories, accountMethodOptions } from '../constants'

export default function DesktopAllRecords({
  allRecords,
  filteredRecords,
  currentRecords,
  selectedTypeFilter,
  setSelectedTypeFilter,
  selectedStatusFilter,
  setSelectedStatusFilter,
  currentCategoryFilterOptions,
  selectedCategories,
  setSelectedCategories,
  startDate,
  setStartDate,
  endDate,
  setEndDate,
  searchText,
  setSearchText,
  filteredTotalIncome,
  filteredTotalExpense,
  filteredNetBalance,
  selectedIds,
  setSelectedIds,
  handleSelectOne,
  handleSelectAll,
  selectedTotalIncome,
  selectedTotalExpense,
  selectedNetBalance,
  isBatchEditing,
  setIsBatchEditing,
  batchForm,
  setBatchForm,
  handleBatchUpdateSubmit,
  handleBatchDelete,
  inlineEditingId,
  setInlineEditingId,
  inlineForm,
  setInlineForm,
  handleStartInlineEdit,
  handleSaveInlineEdit,
  handleHistoryFileUpload,
  historyFileInputRef,
  setUploadingRecordId,
  handleDelete,
  currentPage,
  setCurrentPage,
  totalPages,
  recordsPerPage,
  setRecordsPerPage,
  employees,
  activeEmployees,
  isLoading,
  setView
}) {
  const [previewRecordId, setPreviewRecordId] = useState(null)
  const [imageZoomed, setImageZoomed] = useState(false)

  // 自動選中第一筆或保持目前選中項目
  useEffect(() => {
    if (inlineEditingId) {
      setPreviewRecordId(inlineEditingId)
      return
    }
    if (currentRecords.length > 0) {
      const stillExists = currentRecords.some(r => r.id === previewRecordId)
      if (!stillExists) {
        setPreviewRecordId(currentRecords[0].id)
      }
    } else {
      setPreviewRecordId(null)
    }
  }, [currentRecords, inlineEditingId])

  const previewRecord =
    allRecords.find(r => r.id === previewRecordId) ||
    currentRecords[0] ||
    null

  const toggleCategory = (cat) => {
    if (selectedCategories.includes(cat)) {
      setSelectedCategories(selectedCategories.filter(c => c !== cat))
    } else {
      setSelectedCategories([...selectedCategories, cat])
    }
    setCurrentPage(1)
  }

  const handleResetFilters = () => {
    setSelectedCategories([])
    setSelectedTypeFilter('all')
    setSelectedStatusFilter('all')
    setSearchText('')
    setStartDate('')
    setEndDate('')
    setCurrentPage(1)
    setSelectedIds([])
    setIsBatchEditing(false)
  }

  // 支援鍵盤上下鍵切換選中列
  const handleKeyDown = (e) => {
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'SELECT' || e.target.tagName === 'TEXTAREA') return
    if (currentRecords.length === 0) return
    const idx = currentRecords.findIndex(r => r.id === previewRecordId)
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      const next = currentRecords[Math.min(idx + 1, currentRecords.length - 1)]
      if (next) { setPreviewRecordId(next.id); setInlineEditingId(null); }
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      const prev = currentRecords[Math.max(idx - 1, 0)]
      if (prev) { setPreviewRecordId(prev.id); setInlineEditingId(null); }
    }
  }

  const isEditingPreview = previewRecord && inlineEditingId === previewRecord.id
  const editCategories = inlineForm.type === 'income' ? incomeCategories : expenseCategories

  return (
    <div className="space-y-5 outline-none" tabIndex={0} onKeyDown={handleKeyDown}>
      {/* 標題與篩選統計摘要 */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-[#111111]">全部歷史交易與收據對帳</h2>
          <p className="text-sm text-[#777777] mt-0.5">點選左側任一筆記錄（或使用鍵盤 ↑ ↓ 鍵），右側即時預覽收據與編輯</p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="px-3.5 py-2 rounded-xl bg-[#F6F4EE] border border-[#BEB8AD] text-xs">
            <span className="text-[#777777] mr-1.5">篩選收入</span>
            <span className="font-bold text-emerald-700 tabular-nums">+${filteredTotalIncome.toFixed(2)}</span>
          </div>
          <div className="px-3.5 py-2 rounded-xl bg-[#F6F4EE] border border-[#BEB8AD] text-xs">
            <span className="text-[#777777] mr-1.5">篩選支出</span>
            <span className="font-bold text-rose-700 tabular-nums">-${filteredTotalExpense.toFixed(2)}</span>
          </div>
          <div className="px-3.5 py-2 rounded-xl bg-[#F6F4EE] border border-[#BEB8AD] text-xs">
            <span className="text-[#777777] mr-1.5">淨額</span>
            <span className={`font-bold tabular-nums ${filteredNetBalance >= 0 ? 'text-emerald-700' : 'text-rose-700'}`}>
              ${filteredNetBalance.toFixed(2)}
            </span>
          </div>
        </div>
      </div>

      {/* 頂部篩選工具列 */}
      <div className="bg-[#F6F4EE] border border-[#BEB8AD] rounded-2xl p-4 space-y-3">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3">
          <input
            type="text"
            value={searchText}
            onChange={(e) => { setSearchText(e.target.value); setCurrentPage(1); }}
            placeholder="🔍 搜尋項目、備註、報銷人..."
            className="lg:col-span-2 px-3 py-2 min-h-[40px] rounded-xl bg-[#EDE9DF] border border-[#BEB8AD] text-sm text-[#111111] focus:outline-none focus:border-[#111111]"
          />

          <select
            value={selectedTypeFilter}
            onChange={(e) => { setSelectedTypeFilter(e.target.value); setSelectedCategories([]); setCurrentPage(1); }}
            className="px-3 py-2 min-h-[40px] rounded-xl bg-[#EDE9DF] border border-[#BEB8AD] text-sm text-[#111111]"
          >
            <option value="all">全部類型</option>
            <option value="income">只看收入</option>
            <option value="expense">只看支出</option>
          </select>

          <select
            value={selectedStatusFilter}
            onChange={(e) => { setSelectedStatusFilter(e.target.value); setCurrentPage(1); }}
            className="px-3 py-2 min-h-[40px] rounded-xl bg-[#EDE9DF] border border-[#BEB8AD] text-sm text-[#111111]"
          >
            <option value="all">全部狀態</option>
            <option value="completed">已報銷 / 已入賬</option>
            <option value="pending">未報銷 / 未入賬</option>
          </select>

          <input
            type="date"
            value={startDate}
            onChange={(e) => { setStartDate(e.target.value); setCurrentPage(1); }}
            className="px-3 py-2 min-h-[40px] rounded-xl bg-[#EDE9DF] border border-[#BEB8AD] text-xs text-[#111111]"
            title="開始日期"
          />

          <input
            type="date"
            value={endDate}
            onChange={(e) => { setEndDate(e.target.value); setCurrentPage(1); }}
            className="px-3 py-2 min-h-[40px] rounded-xl bg-[#EDE9DF] border border-[#BEB8AD] text-xs text-[#111111]"
            title="結束日期"
          />
        </div>

        {/* 類別多選標籤與重置 */}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-xs font-semibold text-[#777777] mr-1">類別：</span>
            {currentCategoryFilterOptions.map((cat) => {
              const active = selectedCategories.includes(cat)
              return (
                <button
                  key={cat}
                  onClick={() => toggleCategory(cat)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-semibold border transition-colors ${
                    active
                      ? 'bg-[#111111] text-[#F6F4EE] border-[#111111]'
                      : 'bg-[#EDE9DF] text-[#333333] border-[#BEB8AD] hover:bg-[#E6E1D7]'
                  }`}
                >
                  {cat}
                </button>
              )
            })}
          </div>

          <button
            onClick={handleResetFilters}
            className="text-xs font-semibold px-3 py-1.5 rounded-lg bg-[#E6E1D7] text-[#333333] hover:bg-[#BEB8AD]/40"
          >
            ↺ 重置篩選
          </button>
        </div>

        {/* 批次選取操作列 */}
        {selectedIds.length > 0 && (
          <div className="p-3 rounded-xl bg-[#E6E1D7] border border-[#BEB8AD] flex flex-wrap items-center justify-between gap-3">
            <div className="text-xs font-semibold text-[#111111] space-x-3">
              <span>已選取 {selectedIds.length} 筆</span>
              <span className="text-emerald-700 tabular-nums">收入 +${selectedTotalIncome.toFixed(2)}</span>
              <span className="text-rose-700 tabular-nums">支出 -${selectedTotalExpense.toFixed(2)}</span>
              <span className="tabular-nums">淨額 ${selectedNetBalance.toFixed(2)}</span>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => setIsBatchEditing(!isBatchEditing)}
                className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-blue-600 text-[#F6F4EE] hover:bg-blue-700"
              >
                {isBatchEditing ? '取消批次編輯' : '✏️ 批次更新狀態'}
              </button>
              <button
                onClick={handleBatchDelete}
                className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-rose-700 text-[#F6F4EE] hover:bg-rose-800"
              >
                🗑️ 批次刪除
              </button>
            </div>
          </div>
        )}

        {isBatchEditing && selectedIds.length > 0 && (
          <div className="p-3.5 rounded-xl bg-[#EDE9DF] border border-[#BEB8AD] grid grid-cols-1 sm:grid-cols-5 gap-2.5 items-end">
            <label className="flex items-center gap-2 text-xs font-semibold text-[#111111] pb-2">
              <input
                type="checkbox"
                checked={batchForm.is_reimbursed}
                onChange={(e) => setBatchForm({ ...batchForm, is_reimbursed: e.target.checked })}
                className="w-4 h-4 accent-[#111111]"
              />
              標記為已報銷 / 已入賬
            </label>
            <select
              value={batchForm.reimburser}
              onChange={(e) => setBatchForm({ ...batchForm, reimburser: e.target.value })}
              className="px-2.5 py-2 rounded-lg bg-[#F6F4EE] border border-[#BEB8AD] text-xs"
            >
              <option value="">不更改報銷人</option>
              {employees.map(emp => <option key={emp.id} value={emp.employee_name}>{emp.employee_name} {emp.role ? `[${emp.role}]` : ''}</option>)}
            </select>
            <select
              value={batchForm.reimbursement_method}
              onChange={(e) => setBatchForm({ ...batchForm, reimbursement_method: e.target.value })}
              className="px-2.5 py-2 rounded-lg bg-[#F6F4EE] border border-[#BEB8AD] text-xs"
            >
              <option value="">不更改方式</option>
              {accountMethodOptions.map(m => <option key={m} value={m}>{m}</option>)}
            </select>
            <input
              type="text"
              value={batchForm.remark}
              onChange={(e) => setBatchForm({ ...batchForm, remark: e.target.value })}
              placeholder="批次備註（留空不改）"
              className="px-2.5 py-2 rounded-lg bg-[#F6F4EE] border border-[#BEB8AD] text-xs"
            />
            <button
              onClick={handleBatchUpdateSubmit}
              disabled={isLoading}
              className="px-3 py-2 rounded-lg text-xs font-bold bg-emerald-700 text-[#F6F4EE] hover:bg-emerald-600"
            >
              ✅ 套用批次更新
            </button>
          </div>
        )}
      </div>

      {/* 主體 Master-Detail 左右雙欄 */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* 左欄：交易明細表格 */}
        <div className="lg:col-span-7 bg-[#F6F4EE] border border-[#BEB8AD] rounded-2xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#E6E1D7] text-[#333333] text-xs font-semibold border-b border-[#BEB8AD]">
                  <th className="py-3 pl-4 pr-2 w-9">
                    <input
                      type="checkbox"
                      checked={currentRecords.length > 0 && currentRecords.every(r => selectedIds.includes(r.id))}
                      onChange={handleSelectAll}
                      className="w-4 h-4 accent-[#111111]"
                    />
                  </th>
                  <th className="py-3 px-2.5">日期</th>
                  <th className="py-3 px-2.5">項目 / 類別</th>
                  <th className="py-3 px-2.5">狀態</th>
                  <th className="py-3 px-2.5 text-center">收據</th>
                  <th className="py-3 pr-4 pl-2.5 text-right">金額</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E6E1D7] text-sm">
                {currentRecords.map((r) => {
                  const isSelected = previewRecord && previewRecord.id === r.id
                  return (
                    <tr
                      key={r.id}
                      onClick={() => {
                        setPreviewRecordId(r.id)
                        if (inlineEditingId && inlineEditingId !== r.id) {
                          setInlineEditingId(null)
                        }
                      }}
                      className={`cursor-pointer transition-colors ${
                        isSelected
                          ? 'bg-[#E6E1D7] border-l-4 border-l-[#111111]'
                          : 'hover:bg-[#E6E1D7]/45'
                      }`}
                    >
                      <td className="py-3 pl-4 pr-2" onClick={(e) => e.stopPropagation()}>
                        <input
                          type="checkbox"
                          checked={selectedIds.includes(r.id)}
                          onChange={() => handleSelectOne(r.id)}
                          className="w-4 h-4 accent-[#111111]"
                        />
                      </td>
                      <td className="py-3 px-2.5 text-xs text-[#777777] whitespace-nowrap tabular-nums">
                        {r.transaction_date}
                      </td>
                      <td className="py-3 px-2.5">
                        <div className="font-semibold text-[#111111] leading-snug">
                          {r.item_name || r.category}
                        </div>
                        <div className="text-[11px] text-[#777777] flex flex-wrap gap-1.5 mt-0.5">
                          <span>{r.category}</span>
                          {(r.reimburser || r.advance_deduction_employee) && (
                            <span>• {r.reimburser || r.advance_deduction_employee}</span>
                          )}
                        </div>
                      </td>
                      <td className="py-3 px-2.5 whitespace-nowrap">
                        <span className={`text-[11px] px-2 py-0.5 rounded-full font-semibold border ${
                          r.is_reimbursed
                            ? 'bg-emerald-500/15 text-emerald-800 border-emerald-600/30'
                            : 'bg-amber-500/15 text-amber-800 border-amber-600/30'
                        }`}>
                          {r.type === 'income'
                            ? (r.is_reimbursed ? '已入賬' : '未入賬')
                            : (r.is_reimbursed ? '已報銷' : '未報銷')}
                        </span>
                      </td>
                      <td className="py-3 px-2.5 text-center">
                        {r.receipt_url ? (
                          <span className="inline-block px-2 py-0.5 rounded-md bg-blue-500/15 text-blue-800 text-xs font-semibold">
                            📷
                          </span>
                        ) : (
                          <span className="text-[#BEB8AD] text-xs">—</span>
                        )}
                      </td>
                      <td className={`py-3 pr-4 pl-2.5 text-right font-bold tabular-nums whitespace-nowrap ${
                        r.type === 'income' ? 'text-emerald-700' : 'text-rose-700'
                      }`}>
                        {r.type === 'income' ? '+' : '-'}${Number(r.amount).toFixed(2)}
                      </td>
                    </tr>
                  )
                })}
                {currentRecords.length === 0 && (
                  <tr>
                    <td colSpan={6} className="py-12 text-center text-sm text-[#777777]">
                      沒有符合篩選條件的交易記錄
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* 分頁控制列 */}
          <div className="px-4 py-3 bg-[#E6E1D7]/60 border-t border-[#BEB8AD] flex flex-wrap items-center justify-between gap-2 text-xs text-[#333333]">
            <div className="flex items-center gap-2">
              <span>共 {filteredRecords.length} 筆</span>
              <select
                value={recordsPerPage}
                onChange={(e) => { setRecordsPerPage(Number(e.target.value)); setCurrentPage(1); }}
                className="px-2 py-1 rounded-lg bg-[#F6F4EE] border border-[#BEB8AD]"
              >
                <option value={10}>10 筆/頁</option>
                <option value={20}>20 筆/頁</option>
                <option value={50}>50 筆/頁</option>
              </select>
            </div>
            <div className="flex items-center gap-1.5">
              <button
                onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                disabled={currentPage === 1}
                className="px-3 py-1.5 rounded-lg bg-[#F6F4EE] border border-[#BEB8AD] font-semibold disabled:opacity-40"
              >
                上一頁
              </button>
              <span className="px-2 font-semibold tabular-nums">
                {currentPage} / {totalPages}
              </span>
              <button
                onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                disabled={currentPage === totalPages}
                className="px-3 py-1.5 rounded-lg bg-[#F6F4EE] border border-[#BEB8AD] font-semibold disabled:opacity-40"
              >
                下一頁
              </button>
            </div>
          </div>
        </div>

        {/* 右欄：常駐收據預覽與快捷編輯面板 */}
        <div className="lg:col-span-5 lg:sticky lg:top-6 bg-[#F6F4EE] border border-[#BEB8AD] rounded-2xl p-5 space-y-4">
          {previewRecord ? (
            <>
              <div className="flex items-start justify-between gap-3 border-b border-[#E6E1D7] pb-3">
                <div>
                  <span className="text-[11px] uppercase tracking-wider text-[#777777] font-semibold">
                    記錄詳情與收據預覽 #{previewRecord.id}
                  </span>
                  <h3 className="text-lg font-bold text-[#111111] mt-0.5">
                    {previewRecord.item_name || previewRecord.category}
                  </h3>
                </div>
                <div className={`text-xl font-bold tabular-nums ${
                  previewRecord.type === 'income' ? 'text-emerald-700' : 'text-rose-700'
                }`}>
                  {previewRecord.type === 'income' ? '+' : '-'}${Number(previewRecord.amount).toFixed(2)}
                </div>
              </div>

              {/* 快捷動作列 */}
              <div className="flex flex-wrap gap-2">
                {!isEditingPreview ? (
                  <button
                    onClick={() => handleStartInlineEdit(previewRecord)}
                    className="flex-1 py-2 px-3 min-h-[40px] rounded-xl text-xs font-bold bg-blue-600 text-[#F6F4EE] hover:bg-blue-700 transition-colors"
                  >
                    ✏️ 編輯此筆記錄
                  </button>
                ) : (
                  <button
                    onClick={() => setInlineEditingId(null)}
                    className="flex-1 py-2 px-3 min-h-[40px] rounded-xl text-xs font-bold bg-[#E6E1D7] text-[#333333] hover:bg-[#BEB8AD]/40"
                  >
                    取消編輯
                  </button>
                )}

                <button
                  onClick={() => {
                    setUploadingRecordId(previewRecord.id)
                    if (historyFileInputRef.current) {
                      historyFileInputRef.current.click()
                    }
                  }}
                  className="py-2 px-3 min-h-[40px] rounded-xl text-xs font-semibold bg-[#E6E1D7] text-[#111111] border border-[#BEB8AD] hover:bg-[#BEB8AD]/40"
                >
                  {previewRecord.receipt_url ? '📷 更換收據' : '📷 上傳收據'}
                </button>

                <button
                  onClick={() => handleDelete(previewRecord.id)}
                  className="py-2 px-3 min-h-[40px] rounded-xl text-xs font-semibold bg-rose-500/15 text-rose-800 border border-rose-600/30 hover:bg-rose-500/25"
                >
                  🗑️ 刪除
                </button>
              </div>

              {/* 收據圖片預覽墊 (暖沙底襯托紙本收據) */}
              <div className="rounded-xl bg-[#E6E1D7] border border-[#BEB8AD] p-3">
                {previewRecord.receipt_url ? (
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-[#333333]">收據影像</span>
                      <div className="flex gap-2">
                        <button
                          onClick={() => setImageZoomed(!imageZoomed)}
                          className="px-2 py-1 rounded-md bg-[#F6F4EE] border border-[#BEB8AD] text-[#111111] font-medium"
                        >
                          {imageZoomed ? '🔍 縮小' : '🔍 放大'}
                        </button>
                        <a
                          href={previewRecord.receipt_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-2 py-1 rounded-md bg-blue-500/15 text-blue-800 font-semibold hover:underline"
                        >
                          ↗ 新分頁開啟
                        </a>
                      </div>
                    </div>
                    <div className={`overflow-auto rounded-lg bg-[#EDE9DF] flex justify-center items-center ${
                      imageZoomed ? 'max-h-[560px]' : 'max-h-[320px]'
                    }`}>
                      <img
                        src={previewRecord.receipt_url}
                        alt="收據預覽"
                        onClick={() => setImageZoomed(!imageZoomed)}
                        className={`cursor-zoom-in transition-all object-contain ${
                          imageZoomed ? 'w-full' : 'max-h-[300px] w-auto'
                        }`}
                      />
                    </div>
                  </div>
                ) : (
                  <div className="py-10 text-center space-y-2">
                    <p className="text-2xl">🧾</p>
                    <p className="text-xs font-semibold text-[#777777]">此筆交易尚未上傳收據圖片</p>
                    <button
                      onClick={() => {
                        setUploadingRecordId(previewRecord.id)
                        if (historyFileInputRef.current) historyFileInputRef.current.click()
                      }}
                      className="text-xs font-semibold text-blue-700 hover:underline"
                    >
                      + 立即補傳收據
                    </button>
                  </div>
                )}
              </div>

              {/* 編輯模式 vs 唯讀明細模式 */}
              {isEditingPreview ? (
                <div className="space-y-3 pt-1">
                  <div className="grid grid-cols-2 gap-2.5">
                    <div>
                      <label className="block text-xs font-semibold text-[#333333] mb-1">類型</label>
                      <select
                        value={inlineForm.type}
                        onChange={(e) => setInlineForm({ ...inlineForm, type: e.target.value, category: '' })}
                        className="w-full px-2.5 py-2 rounded-xl bg-[#EDE9DF] border border-[#BEB8AD] text-xs font-semibold"
                      >
                        <option value="expense">支出</option>
                        <option value="income">收入</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#333333] mb-1">金額</label>
                      <input
                        type="number"
                        step="0.01"
                        value={inlineForm.amount}
                        onChange={(e) => setInlineForm({ ...inlineForm, amount: e.target.value })}
                        className="w-full px-2.5 py-2 rounded-xl bg-[#EDE9DF] border border-[#BEB8AD] text-xs font-bold tabular-nums"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2.5">
                    <div>
                      <label className="block text-xs font-semibold text-[#333333] mb-1">日期</label>
                      <input
                        type="date"
                        value={inlineForm.transaction_date}
                        onChange={(e) => setInlineForm({ ...inlineForm, transaction_date: e.target.value })}
                        className="w-full px-2.5 py-2 rounded-xl bg-[#EDE9DF] border border-[#BEB8AD] text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#333333] mb-1">類別</label>
                      <select
                        value={inlineForm.category}
                        onChange={(e) => setInlineForm({ ...inlineForm, category: e.target.value })}
                        className="w-full px-2.5 py-2 rounded-xl bg-[#EDE9DF] border border-[#BEB8AD] text-xs"
                      >
                        <option value="">選擇類別</option>
                        {editCategories.map(c => <option key={c} value={c}>{c}</option>)}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#333333] mb-1">項目名稱</label>
                    <input
                      type="text"
                      value={inlineForm.item_name}
                      onChange={(e) => setInlineForm({ ...inlineForm, item_name: e.target.value })}
                      className="w-full px-2.5 py-2 rounded-xl bg-[#EDE9DF] border border-[#BEB8AD] text-xs"
                    />
                  </div>

                  <div className="p-3 rounded-xl bg-[#E6E1D7]/70 border border-[#BEB8AD] space-y-2">
                    <label className="flex items-center gap-2 text-xs font-semibold text-[#111111]">
                      <input
                        type="checkbox"
                        checked={inlineForm.is_reimbursed}
                        onChange={(e) => setInlineForm({ ...inlineForm, is_reimbursed: e.target.checked })}
                        className="w-4 h-4 accent-[#111111]"
                      />
                      {inlineForm.type === 'income' ? '已入賬' : '已報銷'}
                    </label>
                    {inlineForm.is_reimbursed && inlineForm.type === 'income' && (
                      <select
                        value={inlineForm.account_method}
                        onChange={(e) => setInlineForm({ ...inlineForm, account_method: e.target.value })}
                        className="w-full px-2.5 py-1.5 rounded-lg bg-[#F6F4EE] border border-[#BEB8AD] text-xs"
                      >
                        <option value="">選擇入賬方式...</option>
                        {accountMethodOptions.map(m => <option key={m} value={m}>{m}</option>)}
                      </select>
                    )}
                    {inlineForm.is_reimbursed && inlineForm.type === 'expense' && (
                      <div className="grid grid-cols-2 gap-2">
                        <select
                          value={inlineForm.reimburser}
                          onChange={(e) => setInlineForm({ ...inlineForm, reimburser: e.target.value })}
                          className="px-2 py-1.5 rounded-lg bg-[#F6F4EE] border border-[#BEB8AD] text-xs"
                        >
                          <option value="">報銷人...</option>
                          {employees.map(emp => <option key={emp.id} value={emp.employee_name}>{emp.employee_name} {emp.role ? `[${emp.role}]` : ''}</option>)}
                        </select>
                        <select
                          value={inlineForm.reimbursement_method}
                          onChange={(e) => setInlineForm({ ...inlineForm, reimbursement_method: e.target.value })}
                          className="px-2 py-1.5 rounded-lg bg-[#F6F4EE] border border-[#BEB8AD] text-xs"
                        >
                          <option value="">方式...</option>
                          {accountMethodOptions.map(m => <option key={m} value={m}>{m}</option>)}
                        </select>
                      </div>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#333333] mb-1">備註</label>
                    <input
                      type="text"
                      value={inlineForm.remark}
                      onChange={(e) => setInlineForm({ ...inlineForm, remark: e.target.value })}
                      className="w-full px-2.5 py-2 rounded-xl bg-[#EDE9DF] border border-[#BEB8AD] text-xs"
                    />
                  </div>

                  <button
                    onClick={() => handleSaveInlineEdit(previewRecord.id)}
                    disabled={isLoading}
                    className="w-full py-2.5 min-h-[42px] rounded-xl text-xs font-bold bg-emerald-700 text-[#F6F4EE] hover:bg-emerald-600"
                  >
                    {isLoading ? '儲存中...' : '💾 儲存修改'}
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-3 text-xs pt-1">
                  <div className="p-2.5 rounded-xl bg-[#EDE9DF] border border-[#E6E1D7]">
                    <span className="text-[#777777] block">交易日期</span>
                    <span className="font-semibold text-[#111111] tabular-nums">{previewRecord.transaction_date}</span>
                  </div>
                  <div className="p-2.5 rounded-xl bg-[#EDE9DF] border border-[#E6E1D7]">
                    <span className="text-[#777777] block">類別 / 狀態</span>
                    <span className="font-semibold text-[#111111]">
                      {previewRecord.category} • {previewRecord.type === 'income' ? (previewRecord.is_reimbursed ? '已入賬' : '未入賬') : (previewRecord.is_reimbursed ? '已報銷' : '未報銷')}
                    </span>
                  </div>
                  {(previewRecord.reimburser || previewRecord.advance_deduction_employee) && (
                    <div className="p-2.5 rounded-xl bg-[#EDE9DF] border border-[#E6E1D7]">
                      <span className="text-[#777777] block">報銷人 / 扣款員工</span>
                      <span className="font-semibold text-[#111111]">{previewRecord.reimburser || previewRecord.advance_deduction_employee}</span>
                    </div>
                  )}
                  {(previewRecord.reimbursement_method || previewRecord.account_method) && (
                    <div className="p-2.5 rounded-xl bg-[#EDE9DF] border border-[#E6E1D7]">
                      <span className="text-[#777777] block">結算方式</span>
                      <span className="font-semibold text-[#111111]">{previewRecord.reimbursement_method || previewRecord.account_method}</span>
                    </div>
                  )}
                  {previewRecord.remark && (
                    <div className="col-span-2 p-2.5 rounded-xl bg-[#EDE9DF] border border-[#E6E1D7]">
                      <span className="text-[#777777] block">備註</span>
                      <span className="font-semibold text-[#111111]">{previewRecord.remark}</span>
                    </div>
                  )}
                </div>
              )}
            </>
          ) : (
            <div className="py-16 text-center text-sm text-[#777777]">
              點選左側任一筆交易記錄，即可在此處即時查看收據與編輯
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
