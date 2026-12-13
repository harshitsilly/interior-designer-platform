import {ContractorDashboardPage} from "@/components/dashboard/contractor-dashboard-page"
export default async function Page({params,searchParams}:{params:Promise<{projectId:string;section:string}>;searchParams:Promise<{create?:string;quote?:string}>}){
const q=await searchParams
return <ContractorDashboardPage projectId={(await params).projectId} view={(await params).section} quote={q.quote} create={q.create==="1"}/>
}