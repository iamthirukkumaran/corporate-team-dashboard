import { useState, useMemo } from "react";
import { members, Member } from "@/data/members";
import { MemberCard } from "./MemberCard";
import { SearchFilter } from "./SearchFilter";
import { MemberModal } from "./MemberModal";
import { Users, TrendingUp } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export const TeamDashboard = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedRole, setSelectedRole] = useState("All Roles");
  const [selectedMember, setSelectedMember] = useState<Member | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Filter members based on search and role
  const filteredMembers = useMemo(() => {
    return members.filter((member) => {
      const matchesSearch = member.name.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesRole = selectedRole === "All Roles" || member.role === selectedRole;
      return matchesSearch && matchesRole;
    });
  }, [searchTerm, selectedRole]);

  // Calculate statistics
  const activeMembers = members.filter((m) => m.status === "Active").length;
  const totalProjects = members.reduce((acc, member) => acc + member.projects.length, 0);

  const handleMemberClick = (member: Member) => {
    setSelectedMember(member);
    setIsModalOpen(true);
  };

  const handleModalClose = () => {
    setIsModalOpen(false);
    setSelectedMember(null);
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-12 animate-fade-in">
          <h1 className="text-4xl font-bold text-foreground mb-4">
            Team Dashboard
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Manage and explore our talented team members, their roles, and ongoing projects
          </p>
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card className="animate-fade-in hover-lift">
            <CardContent className="p-6 text-center">
              <Users className="w-12 h-12 mx-auto mb-4 text-primary" />
              <h3 className="text-2xl font-bold text-foreground">{members.length}</h3>
              <p className="text-muted-foreground">Total Team Members</p>
            </CardContent>
          </Card>
          <Card className="animate-fade-in hover-lift" style={{ animationDelay: "0.1s" }}>
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 mx-auto mb-4 bg-success/20 rounded-full flex items-center justify-center">
                <Users className="w-6 h-6 text-success" />
              </div>
              <h3 className="text-2xl font-bold text-foreground">{activeMembers}</h3>
              <p className="text-muted-foreground">Active Members</p>
            </CardContent>
          </Card>
          <Card className="animate-fade-in hover-lift" style={{ animationDelay: "0.2s" }}>
            <CardContent className="p-6 text-center">
              <TrendingUp className="w-12 h-12 mx-auto mb-4 text-primary" />
              <h3 className="text-2xl font-bold text-foreground">{totalProjects}</h3>
              <p className="text-muted-foreground">Active Projects</p>
            </CardContent>
          </Card>
        </div>

        {/* Search and Filter */}
        <SearchFilter
          searchTerm={searchTerm}
          selectedRole={selectedRole}
          onSearchChange={setSearchTerm}
          onRoleChange={setSelectedRole}
        />

        {/* Results Summary */}
        <div className="mb-6">
          <p className="text-muted-foreground">
            Showing {filteredMembers.length} of {members.length} team members
            {searchTerm && (
              <span className="font-medium text-foreground"> matching "{searchTerm}"</span>
            )}
            {selectedRole !== "All Roles" && (
              <span className="font-medium text-foreground"> in {selectedRole} role</span>
            )}
          </p>
        </div>

        {/* Members Grid */}
        {filteredMembers.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredMembers.map((member, index) => (
              <div
                key={member.id}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <MemberCard
                  member={member}
                  onClick={() => handleMemberClick(member)}
                />
              </div>
            ))}
          </div>
        ) : (
          <Card className="text-center py-12 animate-fade-in">
            <CardContent>
              <Users className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
              <h3 className="text-xl font-semibold text-foreground mb-2">
                No team members found
              </h3>
              <p className="text-muted-foreground">
                Try adjusting your search terms or filters to find team members.
              </p>
            </CardContent>
          </Card>
        )}

        {/* Member Detail Modal */}
        <MemberModal
          member={selectedMember}
          open={isModalOpen}
          onClose={handleModalClose}
        />
      </div>
    </div>
  );
};