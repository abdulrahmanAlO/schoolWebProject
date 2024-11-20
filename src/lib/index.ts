// place files you want to import through the `$lib` alias in this folder.
interface lecturejson {
  [key: string]: lecture;
}

interface solutionjson {
  [key: string]: solution;
}

interface solutionTypejson {
  [key: number]: solutionType;
}

interface svgrefjson {
  [key: string]: { ref: null | string };
}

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

interface solution {
  Typ: string;
  Loesung: number | number[];
}

interface solutionType {
  op: solutionOpType;
}

type solutionOpType = "str_comp" | "part" | "split_decimal" | "chart";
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
