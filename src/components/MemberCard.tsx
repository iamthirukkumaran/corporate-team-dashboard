import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Member } from "@/data/members";
import { MapPin, Mail } from "lucide-react";

interface MemberCardProps {
  member: Member;
  onClick: () => void;
}

const getInitials = (name: string): string => {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase();
};

const getRoleColor = (role: string): string => {
  switch (role.toLowerCase()) {
    case "developer":
      return "bg-primary/10 text-primary border-primary/20";
    case "designer":
      return "bg-accent/50 text-accent-foreground border-accent/30";
    case "manager":
      return "bg-secondary text-secondary-foreground border-border";
    default:
      return "bg-muted text-muted-foreground border-border";
  }
};

export const MemberCard = ({ member, onClick }: MemberCardProps) => {
  return (
    <Card
      className="card-hover hover-lift cursor-pointer animate-fade-in group"
      onClick={onClick}
    >
      <CardContent className="p-6">
        <div className="flex items-start space-x-4">
          {/* Avatar */}
          <div className="flex-shrink-0">
            <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-semibold text-lg group-hover:scale-110 transition-transform duration-200">
              {getInitials(member.name)}
            </div>
          </div>

          {/* Member Info */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-lg font-semibold text-foreground truncate group-hover:text-primary transition-colors">
                {member.name}
              </h3>
              <Badge
                className={`text-xs font-medium ${
                  member.status === "Active" ? "status-active" : "status-inactive"
                }`}
              >
                {member.status}
              </Badge>
            </div>

            <div className="space-y-2">
              <Badge variant="outline" className={getRoleColor(member.role)}>
                {member.role}
              </Badge>

              <div className="flex items-center text-sm text-muted-foreground">
                <Mail className="w-4 h-4 mr-2" />
                <span className="truncate">{member.email}</span>
              </div>

              <div className="flex items-center text-sm text-muted-foreground">
                <MapPin className="w-4 h-4 mr-2" />
                <span>{member.location}</span>
              </div>
            </div>

            {/* Projects count */}
            <div className="mt-4 text-sm text-muted-foreground">
              {member.projects.length} active project{member.projects.length !== 1 ? "s" : ""}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};