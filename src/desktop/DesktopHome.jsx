import React from 'react'
import { incomeCategories, expenseCategories, accountMethodOptions } from '../constants'

export default function DesktopHome({
  type,
  setType,
  amount,
  setAmount,
  category,
  setCategory,
  itemName,
  setItemName,
  transactionDate,
  setTransactionDate,
  isReimbursed,
  setIsReimbursed,
  accountMethod,
  setAccountMethod,
  reimburser,
  setReimburser,
  employees,
  activeEmployees,
  reimbursementMethod,
  setReimbursementMethod,
  remark,
  setRemark,
  fileInputRef,
  setFile,
  handleSubmit,
  resetForm,
  isLoading,
  balance,
  allRecords,
  handleDelete,
  handleStartInlineEdit,
  setSelectedCategories,
  setSelectedTypeFilter,
  setSelectedStatusFilter,
  setSearchText,
  setStartDate,
  setEndDate,
  setCurrentPage,
  setSelectedIds,
  setView
}) {
  const categories = type === 'income' ? incomeCategories : expenseCategories

  const totalIncome = allRecords
    .filter(r => r.type === 'income')
    .reduce((sum, r) => sum + Number(r.amount || 0), 0)
  const totalExpense = allRecords
    .filter(r => r.type === 'expense')
    .reduce((sum, r) => sum + Number(r.amount || 0), 0)
  const pendingCount = allRecords.filter(r => !r.is_reimbursed).length

  const goToAllWithFilter = (filterType = 'all', filterStatus = 'all') => {
    setSelectedCategories([])
    setSelectedTypeFilter(filterType)
    setSelectedStatusFilter(filterStatus)
    setSearchText('')
    setStartDate('')
    setEndDate('')
    setCurrentPage(1)
    setSelectedIds([])
    setView('all')
  }

  return (
    <div className="space-y-6">
      {/* 頁面標題列 */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-[#111111]">記賬總覽與快捷錄入</h2>
          <p className="text-sm text-[#777777] mt-0.5">左側快速新增收支與收據，右側即時檢視公司結餘與近期明細</p>
        </div>
        <button
          onClick={() => goToAllWithFilter('all', 'all')}
          className="px-4 py-2.5 min-h-[42px] rounded-xl text-sm font-semibold bg-[#111111] text-[#F6F4EE] hover:bg-[#333333] transition-colors"
        >
          📊 前往完整對帳表格 →
        </button>
      </div>

      {/* 頂部 KPI 統計列 */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <div className="bg-[#F6F4EE] border border-[#BEB8AD] rounded-2xl p-4">
          <p className="text-xs font-semibold text-[#777777]">目前公司結餘</p>
          <p className={`text-2xl font-bold tabular-nums mt-1 ${balance >= 0 ? 'text-emerald-700' : 'text-rose-700'}`}>
            HK$ {balance.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </p>
          <p className="text-[11px] text-[#777777] mt-1">共 {allRecords.length} 筆總交易</p>
        </div>

        <button
          onClick={() => goToAllWithFilter('income', 'all')}
          className="text-left bg-[#F6F4EE] border border-[#BEB8AD] hover:border-emerald-600/50 rounded-2xl p-4 transition-colors"
        >
          <p className="text-xs font-semibold text-[#777777]">累計總收入</p>
          <p className="text-2xl font-bold tabular-nums text-emerald-700 mt-1">
            +${totalIncome.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </p>
          <p className="text-[11px] text-emerald-700 mt-1 font-medium">點擊篩選收入明細 →</p>
        </button>

        <button
          onClick={() => goToAllWithFilter('expense', 'all')}
          className="text-left bg-[#F6F4EE] border border-[#BEB8AD] hover:border-rose-600/50 rounded-2xl p-4 transition-colors"
        >
          <p className="text-xs font-semibold text-[#777777]">累計總支出</p>
          <p className="text-2xl font-bold tabular-nums text-rose-700 mt-1">
            -${totalExpense.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </p>
          <p className="text-[11px] text-rose-700 mt-1 font-medium">點擊篩選支出明細 →</p>
        </button>

        <button
          onClick={() => goToAllWithFilter('all', 'pending')}
          className="text-left bg-[#F6F4EE] border border-[#BEB8AD] hover:border-amber-600/50 rounded-2xl p-4 transition-colors"
        >
          <p className="text-xs font-semibold text-[#777777]">待處理（未報銷 / 未入賬）</p>
          <p className="text-2xl font-bold tabular-nums text-amber-700 mt-1">
            {pendingCount} 筆
          </p>
          <p className="text-[11px] text-amber-700 mt-1 font-medium">點擊查看待處理項目 →</p>
        </button>
      </div>

      {/* 主體雙欄：左錄入表單 + 右近期明細 */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* 左欄：快捷記賬表單 */}
        <div className="lg:col-span-5 bg-[#F6F4EE] border border-[#BEB8AD] rounded-2xl p-5 space-y-4">
          <div className="flex items-center justify-between border-b border-[#E6E1D7] pb-3">
            <h3 className="text-base font-bold text-[#111111]">新增收支記錄</h3>
            <button
              type="button"
              onClick={resetForm}
              className="text-xs text-[#777777] hover:text-[#111111] px-2.5 py-1 rounded-lg bg-[#E6E1D7]"
            >
              清空重填
            </button>
          </div>

          {/* 類型切換 */}
          <div className="grid grid-cols-2 gap-2 p-1 rounded-xl bg-[#E6E1D7] border border-[#BEB8AD]">
            <button
              type="button"
              onClick={() => { setType('expense'); setCategory(''); }}
              className={`py-2.5 min-h-[42px] rounded-lg text-sm font-bold transition-all ${
                type === 'expense'
                  ? 'bg-rose-700 text-[#F6F4EE] shadow-sm'
                  : 'text-[#333333] hover:bg-[#F6F4EE]/60'
              }`}
            >
              支出 (Expense)
            </button>
            <button
              type="button"
              onClick={() => { setType('income'); setCategory(''); }}
              className={`py-2.5 min-h-[42px] rounded-lg text-sm font-bold transition-all ${
                type === 'income'
                  ? 'bg-emerald-700 text-[#F6F4EE] shadow-sm'
                  : 'text-[#333333] hover:bg-[#F6F4EE]/60'
              }`}
            >
              收入 (Income)
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-[#333333] mb-1">金額 (HK$) *</label>
              <input
                type="number"
                step="0.01"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="0.00"
                className="w-full px-3 py-2.5 min-h-[42px] rounded-xl bg-[#EDE9DF] border border-[#BEB8AD] text-[#111111] font-bold tabular-nums focus:outline-none focus:border-[#111111]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#333333] mb-1">交易日期</label>
              <input
                type="date"
                value={transactionDate}
                onChange={(e) => setTransactionDate(e.target.value)}
                className="w-full px-3 py-2.5 min-h-[42px] rounded-xl bg-[#EDE9DF] border border-[#BEB8AD] text-[#111111] focus:outline-none focus:border-[#111111]"
              />
            </div>
          </div>

          {/* 類別快捷按鈕 */}
          <div>
            <label className="block text-xs font-semibold text-[#333333] mb-1.5">類別 *</label>
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`px-3 py-1.5 min-h-[38px] rounded-xl text-xs font-semibold border transition-colors ${
                    category === cat
                      ? 'bg-[#111111] text-[#F6F4EE] border-[#111111]'
                      : 'bg-[#EDE9DF] text-[#333333] border-[#BEB8AD] hover:bg-[#E6E1D7]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#333333] mb-1">項目名稱</label>
            <input
              type="text"
              value={itemName}
              onChange={(e) => setItemName(e.target.value)}
              placeholder="例如：購買器材、交通車資..."
              className="w-full px-3 py-2.5 min-h-[42px] rounded-xl bg-[#EDE9DF] border border-[#BEB8AD] text-[#111111] focus:outline-none focus:border-[#111111]"
            />
          </div>

          {/* 報銷 / 入賬狀態 */}
          <div className="p-3.5 rounded-xl bg-[#E6E1D7]/70 border border-[#BEB8AD] space-y-3">
            <label className="flex items-center gap-2.5 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={isReimbursed}
                onChange={(e) => setIsReimbursed(e.target.checked)}
                className="w-4 h-4 accent-[#111111] rounded"
              />
              <span className="text-sm font-semibold text-[#111111]">
                {type === 'income' ? '已入賬' : '已報銷 / 已結算'}
              </span>
            </label>

            {type === 'income' && isReimbursed && (
              <div>
                <label className="block text-xs font-semibold text-[#333333] mb-1">入賬方式</label>
                <select
                  value={accountMethod}
                  onChange={(e) => setAccountMethod(e.target.value)}
                  className="w-full px-3 py-2 min-h-[40px] rounded-xl bg-[#F6F4EE] border border-[#BEB8AD] text-sm text-[#111111]"
                >
                  <option value="">請選擇入賬方式...</option>
                  {accountMethodOptions.map(m => <option key={m} value={m}>{m}</option>)}
                </select>
              </div>
            )}

            {type === 'expense' && isReimbursed && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <div>
                  <label className="block text-xs font-semibold text-[#333333] mb-1">報銷人</label>
                  <select
                    value={reimburser}
                    onChange={(e) => setReimburser(e.target.value)}
                    className="w-full px-3 py-2 min-h-[40px] rounded-xl bg-[#F6F4EE] border border-[#BEB8AD] text-sm text-[#111111]"
                  >
                    <option value="">選擇員工...</option>
                    {employees.map(emp => (
                      <option key={emp.id} value={emp.employee_name}>{emp.employee_name} {emp.role ? `[${emp.role}]` : ''}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#333333] mb-1">報銷方式</label>
                  <select
                    value={reimbursementMethod}
                    onChange={(e) => setReimbursementMethod(e.target.value)}
                    className="w-full px-3 py-2 min-h-[40px] rounded-xl bg-[#F6F4EE] border border-[#BEB8AD] text-sm text-[#111111]"
                  >
                    <option value="">請選擇...</option>
                    {accountMethodOptions.map(m => <option key={m} value={m}>{m}</option>)}
                  </select>
                </div>
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-[#333333] mb-1">備註</label>
              <input
                type="text"
                value={remark}
                onChange={(e) => setRemark(e.target.value)}
                placeholder="選填備註..."
                className="w-full px-3 py-2.5 min-h-[42px] rounded-xl bg-[#EDE9DF] border border-[#BEB8AD] text-sm text-[#111111]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#333333] mb-1">上傳收據圖片</label>
              <input
                type="file"
                ref={fileInputRef}
                accept="image/*"
                onChange={(e) => setFile(e.target.files[0])}
                className="w-full text-xs text-[#333333] file:mr-2 file:py-2 file:px-3 file:rounded-lg file:border file:border-[#BEB8AD] file:bg-[#E6E1D7] file:text-[#111111] file:font-semibold"
              />
            </div>
          </div>

          <button
            type="button"
            onClick={handleSubmit}
            disabled={isLoading}
            className="w-full py-3 min-h-[46px] rounded-xl font-bold text-sm bg-blue-600 hover:bg-blue-700 text-[#F6F4EE] shadow-sm transition-colors disabled:opacity-50"
          >
            {isLoading ? '⏳ 儲存中...' : '✅ 新增交易記錄'}
          </button>
        </div>

        {/* 右欄：近期交易明細 */}
        <div className="lg:col-span-7 bg-[#F6F4EE] border border-[#BEB8AD] rounded-2xl overflow-hidden">
          <div className="px-5 py-4 border-b border-[#BEB8AD] flex items-center justify-between bg-[#E6E1D7]/50">
            <div>
              <h3 className="text-base font-bold text-[#111111]">最近交易明細</h3>
              <p className="text-xs text-[#777777]">顯示最新 8 筆記錄，點擊可快速跳轉編輯或查看收據</p>
            </div>
            <button
              onClick={() => goToAllWithFilter('all', 'all')}
              className="text-xs font-semibold text-blue-700 hover:underline px-3 py-1.5 rounded-lg bg-blue-500/10 border border-blue-600/20"
            >
              查看全部 →
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#E6E1D7] text-[#333333] text-xs font-semibold border-b border-[#BEB8AD]">
                  <th className="py-2.5 px-4">日期</th>
                  <th className="py-2.5 px-3">項目 / 類別</th>
                  <th className="py-2.5 px-3">狀態</th>
                  <th className="py-2.5 px-3 text-right">金額</th>
                  <th className="py-2.5 px-4 text-right">操作</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E6E1D7] text-sm">
                {allRecords.slice(0, 8).map((r) => (
                  <tr key={r.id} className="hover:bg-[#E6E1D7]/40 transition-colors">
                    <td className="py-3 px-4 text-xs text-[#777777] whitespace-nowrap tabular-nums">
                      {r.transaction_date}
                    </td>
                    <td className="py-3 px-3">
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-[#111111]">
                          {r.item_name || r.category}
                        </span>
                        <span className="text-[11px] px-2 py-0.5 rounded-md bg-[#E6E1D7] text-[#333333]">
                          {r.category}
                        </span>
                        {r.receipt_url && (
                          <span title="附有收據" className="text-xs text-blue-700">📷</span>
                        )}
                      </div>
                      {r.remark && (
                        <p className="text-xs text-[#777777] truncate max-w-[220px]">{r.remark}</p>
                      )}
                    </td>
                    <td className="py-3 px-3 whitespace-nowrap">
                      <span className={`text-[11px] px-2.5 py-0.5 rounded-full font-semibold border ${
                        r.is_reimbursed
                          ? 'bg-emerald-500/15 text-emerald-800 border-emerald-600/30'
                          : 'bg-amber-500/15 text-amber-800 border-amber-600/30'
                      }`}>
                        {r.type === 'income'
                          ? (r.is_reimbursed ? '已入賬' : '未入賬')
                          : (r.is_reimbursed ? '已報銷' : '未報銷')}
                      </span>
                    </td>
                    <td className={`py-3 px-3 text-right font-bold tabular-nums whitespace-nowrap ${
                      r.type === 'income' ? 'text-emerald-700' : 'text-rose-700'
                    }`}>
                      {r.type === 'income' ? '+' : '-'}${Number(r.amount).toFixed(2)}
                    </td>
                    <td className="py-3 px-4 text-right whitespace-nowrap">
                      <div className="inline-flex gap-1.5">
                        <button
                          onClick={() => {
                            handleStartInlineEdit(r)
                            setView('all')
                          }}
                          className="text-xs font-semibold px-2.5 py-1 rounded-lg bg-blue-500/15 text-blue-800 hover:bg-blue-500/25"
                        >
                          編輯
                        </button>
                        <button
                          onClick={() => handleDelete(r.id)}
                          className="text-xs font-semibold px-2.5 py-1 rounded-lg bg-rose-500/15 text-rose-800 hover:bg-rose-500/25"
                        >
                          刪除
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
                {allRecords.length === 0 && (
                  <tr>
                    <td colSpan={5} className="py-10 text-center text-sm text-[#777777]">
                      尚無交易記錄
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}
