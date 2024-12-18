interface lecture {
  Header: string;
  Topic: string;
  Example: string;
  Image?: { title: string; src: "/grafik.png" };
  Assignments: string[];
  Solutions: string[];
  ReferTo: lectureReferTo;
  Description?: string;
  Formula?: string;
}
interface lectureReferTo {
  text: string;
  id: number;
}

interface chart_keys {
  head1: string;
  head2: string;
  notice: string;
  add: string;
  label: string;
  error: {
    overflow: string;
    negative_input: string;
  };
}

interface solution_type_keys {
  chart: { create: string; op: string };
  str_comp: { create: string; op: string };
  part: { create: string; op: string };
  split_decimal: { create: string; op: string };
}
interface assignment_keys {
  title: string;
  solve: string;
  download: string;
  text: string
}

interface login_keys {
  enter_password: string,
  login: string,
  logged_in_as_teacher: string,
  logged_in_as_parent: string,
  teacher: string,
  parent: string
}

interface action_keys {
  delete: string,
  confirm: string,
  info: string,
  edit: string,
  navigate: string,
  create: string
}

interface category_keys {
  cat_for: string
  for: string
  loading: string
  delete: string
  none: string
  new: string
  choose: string
}

interface keys {
  Descripton: lang_generic<string>;
  Example: lang_generic<string>;
  Assignments: lang_generic<assignment_keys>;
  Verweis: lang_generic<string>;
  Formula: lang_generic<string>;
  Solution: lang_generic<solution_keys>;
  Chart: lang_generic<chart_keys>;
  Grade: lang_generic<string>;
  SolutionType: lang_generic<solution_type_keys>;
  Login: lang_generic<login_keys>;
  Action: lang_generic<action_keys>
  Category: lang_generic<category_keys>;

}

interface solution_keys {
  head: string;
  download: string;
  wrong: string;
  right: string;
  notice: string;
}

interface lang_generic<P> {
  de: P;
  en: P;
}
