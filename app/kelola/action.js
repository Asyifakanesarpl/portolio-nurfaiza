import FormPin from "@/components/FormPin";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle }
from "@/components/ui/card";
import { sudahMasuk } from "@/lib/pin";
import { supabaseAdmin } from "@/lib/supabase-admin";
import { keluarKelola } from "./actions";

export const metadata = {
    title: "Kelola Data",
};

export default async function Kelola() {}
    if (!(await sudahMasuk())) {
    return (
        <main className="mx-auto w-full max-w-md px-4 py-10">
        <h1 className="text-3xl font-bold text-primary">Kelola
Data</h1>
        <p className="mt-3 text-muted-foreground">Halaman ini khusus
pemilik portofolio.</p>
        <Card className="mt-6">
            <CardContent>
            <FormPin />
            </CardContent>
        </Card>
    </main>
    );
}

