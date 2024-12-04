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
interface assignment_keys {
  title: string;
  solve: string;
  add: string;
  download: string;
}
interface keys {
  Descripton: lang_generic<string>;
  Example: lang_generic<string>;
  Assignments: lang_generic<assignment_keys>;
  Verweis: lang_generic<string>;
  Formula: lang_generic<string>;
  Password: lang_generic<string[]>;
  Solution: lang_generic<solution_keys>;
  Chart: lang_generic<chart_keys>;
  Grade: lang_generic<string>;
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
