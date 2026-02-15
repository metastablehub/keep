import UserAvatar from "@/components/navbar/UserAvatar";
import { useUser } from "../model/useUser";
import { UserCircleIcon } from "@heroicons/react/24/outline";
import clsx from "clsx";

export function UserStatefulAvatar({
  email,
  size = "sm",
}: {
  email: string;
  size?: "sm" | "xs";
}) {
  const user = useUser(email);
  const sizeClass =
    size === "sm" ? "size-7" : "size-5";
  if (!user) {
    return (
      <UserCircleIcon
        className={clsx("text-gray-600 !p-0", sizeClass)}
      />
    );
  }
  return (
    <UserAvatar
      name={user?.name}
      image={user?.picture}
      size={size}
      email={email}
    />
  );
}
