import React, { useState } from 'react'

export default function DesktopLayout({
  view,
  setView,
  balance,
  isLoading,
  handleRefreshData,
  switchUiMode,
  setSelectedCategories,
  setSelectedTypeFilter,
  setSelectedStatusFilter,
  setSearchText,
  setStartDate,
  setEndDate,
  setCurrentPage,
  setSelectedIds,
  setIsBatchEditing,
  setInlineEditingId,
  setEditingDocId,
  setDocType,
  setSelectedCustomerId,
  setIssuedBy,
  setDocRemark,
  setPaymentPercentage,
  setPaymentMethod,
  setPaymentRemark,
  setItems,
  setEditingCustId,
  setNewCustName,
  setNewCustContact,
  setNewCustEmail,
  setNewCustPhone,
  setNewCustAddress,
  setNewCustStatus,
  children
}) {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const navigateTo = (targetView) => {
    if (targetView === 'all') {
      setSelectedCategories([])
      setSelectedTypeFilter('all')
      setSelectedStatusFilter('all')
      setSearchText('')
      setStartDate('')
      setEndDate('')
      setCurrentPage(1)
      setSelectedIds([])
      setIsBatchEditing(false)
      setInlineEditingId(null)
    } else if (targetView === 'createDoc') {
      setEditingDocId(null)
      setDocType('quotation')
      setSelectedCustomerId('')
      setIssuedBy('')
      setDocRemark('')
      setPaymentPercentage(100)
      setPaymentMethod('銀行轉賬')
      setPaymentRemark('')
      setItems([{ item_name: '', quantity: 1, sessions: 1, unit_price: 0, isCustom: false }])
    } else if (targetView === 'customers') {
      setEditingCustId(null)
      setNewCustName('')
      setNewCustContact('')
      setNewCustEmail('')
      setNewCustPhone('')
      setNewCustAddress('')
      setNewCustStatus('active')
    }
    setView(targetView)
    setSidebarOpen(false)
  }

  const navItems = [
    { id: 'home', label: '記賬主畫面', icon: '🏠' },
    { id: 'all', label: '全部歷史記錄', icon: '📊' },
    { id: 'documents', label: '單據記錄', icon: '📄' },
    { id: 'createDoc', label: '建立單據', icon: '➕' },
  ]

  const manageItems = [
    { id: 'customers', label: '客戶管理', icon: '👥' },
    { id: 'salary', label: '支付薪金', icon: '💰' },
    { id: 'advances', label: '人事及資金', icon: '👤' },
    { id: 'itemOptions', label: '項目說明管理', icon: '📋' },
  ]

  const SidebarContent = () => (
    <div className="flex flex-col h-full bg-[#111111] text-[#F6F4EE] select-none">
      {/* 頂部品牌與結餘小卡 */}
      <div className="p-5 border-b border-[#333333]">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[11px] uppercase tracking-widest text-[#BEB8AD] font-semibold">STCCML ADMIN</p>
            <h1 className="text-lg font-bold text-[#F6F4EE] mt-0.5">公司記賬系統</h1>
          </div>
          <button
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden text-[#BEB8AD] hover:text-[#F6F4EE] p-1.5 rounded-lg"
            aria-label="關閉選單"
          >
            ✕
          </button>
        </div>

        <div className="mt-4 p-3 rounded-xl bg-[#1C1C1A] border border-[#333333]">
          <p className="text-[11px] text-[#BEB8AD]">目前公司結餘</p>
          <p className={`text-xl font-bold tabular-nums mt-0.5 ${balance >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
            HK$ {balance.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </p>
        </div>
      </div>

      {/* 主導覽 */}
      <div className="flex-1 overflow-y-auto px-3 py-4 space-y-6">
        <div>
          <p className="px-3 text-[11px] font-semibold uppercase tracking-wider text-[#777777] mb-2">日常作業</p>
          <div className="space-y-1">
            {navItems.map((item) => {
              const active = view === item.id
              return (
                <button
                  key={item.id}
                  onClick={() => navigateTo(item.id)}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 min-h-[42px] rounded-xl text-sm font-medium transition-all ${
                    active
                      ? 'bg-[#333333] text-[#F6F4EE] shadow-sm border-l-4 border-[#E6E1D7]'
                      : 'text-[#BEB8AD] hover:bg-[#1E1E1C] hover:text-[#F6F4EE]'
                  }`}
                >
                  <span className="text-base">{item.icon}</span>
                  <span>{item.label}</span>
                </button>
              )
            })}
          </div>
        </div>

        <div>
          <p className="px-3 text-[11px] font-semibold uppercase tracking-wider text-[#777777] mb-2">行政與設定</p>
          <div className="space-y-1">
            {manageItems.map((item) => {
              const active = view === item.id
              return (
                <button
                  key={item.id}
                  onClick={() => navigateTo(item.id)}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 min-h-[42px] rounded-xl text-sm font-medium transition-all ${
                    active
                      ? 'bg-[#333333] text-[#F6F4EE] shadow-sm border-l-4 border-[#E6E1D7]'
                      : 'text-[#BEB8AD] hover:bg-[#1E1E1C] hover:text-[#F6F4EE]'
                  }`}
                >
                  <span className="text-base">{item.icon}</span>
                  <span>{item.label}</span>
                </button>
              )
            })}
          </div>
        </div>
      </div>

      {/* 底部操作區 */}
      <div className="p-4 border-t border-[#333333] space-y-2">
        <button
          onClick={handleRefreshData}
          disabled={isLoading}
          className="w-full flex items-center justify-center gap-2 px-3 py-2.5 min-h-[42px] rounded-xl text-xs font-semibold bg-emerald-700 hover:bg-emerald-600 text-[#F6F4EE] transition-colors disabled:opacity-50"
        >
          <span>{isLoading ? '⏳ 更新數據中...' : '🔄 更新數據'}</span>
        </button>
        <button
          onClick={() => switchUiMode('mobile')}
          className="w-full flex items-center justify-center gap-2 px-3 py-2 min-h-[38px] rounded-xl text-xs font-medium bg-[#1C1C1A] hover:bg-[#2A2A27] text-[#BEB8AD] border border-[#333333] transition-colors"
        >
          <span>📱 切換回手機版介面</span>
        </button>
      </div>
    </div>
  )

  return (
    <div className="min-h-screen bg-[#E6E1D7] text-[#111111] flex font-sans">
      {/* 電腦與橫向平板固定側邊欄 (lg 以上) */}
      <aside className="hidden lg:block w-64 shrink-0 sticky top-0 h-screen no-print">
        <SidebarContent />
      </aside>

      {/* 平板直向滑出抽屜側邊欄 (lg 以下) */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex no-print">
          <div
            className="fixed inset-0 bg-[#111111]/60 backdrop-blur-xs"
            onClick={() => setSidebarOpen(false)}
          />
          <aside className="relative w-72 max-w-[80vw] h-full z-10 shadow-2xl">
            <SidebarContent />
          </aside>
        </div>
      )}

      {/* 右側主工作區 */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* 平板直向頂部工具列 (lg 以下顯示) */}
        <header className="lg:hidden bg-[#111111] text-[#F6F4EE] px-4 py-3 flex items-center justify-between sticky top-0 z-30 border-b border-[#333333] no-print">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(true)}
              className="p-2 rounded-lg bg-[#262624] text-[#F6F4EE] min-h-[40px] min-w-[40px] flex items-center justify-center"
              aria-label="開啟選單"
            >
              ☰
            </button>
            <div>
              <span className="font-bold text-sm">公司記賬系統</span>
              <span className={`ml-2 text-xs font-bold tabular-nums ${balance >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                HK$ {balance.toFixed(2)}
              </span>
            </div>
          </div>
          <button
            onClick={handleRefreshData}
            disabled={isLoading}
            className="bg-emerald-700 text-[#F6F4EE] text-xs px-3 py-2 rounded-lg font-semibold min-h-[38px]"
          >
            {isLoading ? '更新中...' : '🔄 更新'}
          </button>
        </header>

        <main className="flex-1 p-4 md:p-6 lg:p-7 max-w-[1600px] w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  )
}
