import { auth } from "@/auth";
import prisma from "@/lib/prisma";
import { ShieldAlert, Users } from "lucide-react";
import { formatDistanceToNow } from "date-fns";

export default async function AdminDashboard() {
  const session = await auth();
  
  if (session?.user?.role !== "ADMIN") {
    return (
      <div className="min-h-screen p-6 max-w-2xl mx-auto pt-20 text-center flex flex-col items-center">
        <ShieldAlert className="h-16 w-16 text-primary mb-6 mx-auto opacity-50" />
        <h1 className="text-3xl font-semibold mb-2">Access Denied</h1>
        <p className="text-muted-foreground text-lg">
          The Admin Dashboard is restricted to platform administrators.
        </p>
      </div>
    );
  }

  const users = await prisma.user.findMany({
    orderBy: { email: "asc" },
  });

  return (
    <div className="min-h-screen p-6 max-w-4xl mx-auto pt-10">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-primary">Admin Control Center</h1>
          <p className="text-sm text-muted-foreground mt-1">Manage users, research, and platform settings.</p>
        </div>
      </div>
      
      <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
        <div className="flex items-center space-x-2 mb-6 text-foreground font-semibold">
          <Users className="h-5 w-5 text-primary" />
          <h2>Registered Users ({users.length})</h2>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="text-xs text-muted-foreground uppercase bg-secondary/50 border-b border-border">
              <tr>
                <th className="px-4 py-3 rounded-tl-lg">Name</th>
                <th className="px-4 py-3">Email</th>
                <th className="px-4 py-3">Role</th>
                <th className="px-4 py-3 rounded-tr-lg text-right">Action</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user.id} className="border-b border-border/50 hover:bg-secondary/20 transition-colors">
                  <td className="px-4 py-4 font-medium">{user.name || "Unknown"}</td>
                  <td className="px-4 py-4 text-muted-foreground">{user.email}</td>
                  <td className="px-4 py-4">
                    <span className={`px-2 py-1 rounded text-[10px] font-bold tracking-wider ${
                      user.role === "ADMIN" ? "bg-primary/20 text-primary" : "bg-secondary text-foreground"
                    }`}>
                      {user.role}
                    </span>
                  </td>
                  <td className="px-4 py-4 text-right">
                     <button className="text-muted-foreground hover:text-primary transition-colors text-xs">Edit</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
