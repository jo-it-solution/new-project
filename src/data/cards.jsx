import React from "react";
import {
  Book02Icon,
  Mortarboard02Icon,
  Building06Icon,
  UserGroupIcon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";

const cards = [
  {
    icon: <HugeiconsIcon icon={Book02Icon} size={96} color="#6BBF3B" />,
    title: "High Quality Academic Programs",
  },
  {
    icon: <HugeiconsIcon icon={Mortarboard02Icon} size={96} color="#6BBF3B" />,
    title: "Qualified & Committed Staff",
  },
  {
    icon: <HugeiconsIcon icon={Building06Icon} size={96} color="#6BBF3B" />,
    title: "State-of-the-Art Infrastructure",
  },
  {
    icon: <HugeiconsIcon icon={UserGroupIcon} size={96} color="#6BBF3B" />,
    title: "Student-centered Teaching and Learning",
  },
];

export default cards;
