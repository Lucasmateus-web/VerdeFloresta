import { Leaf } from "lucide-react"
import { DashboardStats } from "@/components/dashboard-stats"
import { QuickAccessCards } from "@/components/quick-access-cards"
import { getBuyerYearSummary, getSolicitacoesDashboardCounts } from "@/lib/server/solicitacoes"
import { getLeadTimeSummary } from "@/lib/server/export-suprimentos"

export const dynamic = "force-dynamic"
export const runtime = "nodejs"

export default function HomePage() {
  const now = new Date()
  const year = now.getFullYear()
  const month = now.getMonth() + 1

  const buyerSummary = getBuyerYearSummary({ year })
  const solicitacoesCounts = getSolicitacoesDashboardCounts({ now })
  const leadTimeSummary = getLeadTimeSummary({ year, month })

  return (
    <main className="min-h-screen">
      <section className="relative overflow-hidden py-20 px-4">
        <div className="max-w-7xl mx-auto text-center relative z-10">
          <div className="mb-8 flex justify-center">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-[#406D61] to-[#224B40] rounded-3xl blur-2xl opacity-20" />
              <div className="relative bg-white/80 backdrop-blur-sm rounded-3xl p-6 shadow-xl border border-[#406D61]/10">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#406D61] to-[#224B40] flex items-center justify-center shadow-lg">
                    <Leaf className="w-9 h-9 text-white" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-[#133129]">VerdeFloresta</h2>
                    <p className="text-sm text-[#406D61] font-medium">Soluções de Gestão de Compras</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
            VerdeFloresta <span className="gradient-text">Dashboard</span>
          </h1>

          <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-12 leading-relaxed">
            Gerencie seus processos de compra, monitore indicadores e tome decisões com base em dados centralizados.
          </p>

          <DashboardStats
            totalCompradores={buyerSummary.totalCompradores}
            pedidosMes={leadTimeSummary.pcsEmitidosMes}
            itensEmAberto={solicitacoesCounts.itensEmAberto}
            itensAtrasados={solicitacoesCounts.itensAtrasados}
          />
        </div>
      </section>

      {/* Quick Access Cards */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Visão Geral do Sistema</h2>
            <p className="text-muted-foreground">Acompanhe os principais indicadores e áreas do sistema</p>
          </div>

          <QuickAccessCards />
        </div>
      </section>
    </main>
  )
}
