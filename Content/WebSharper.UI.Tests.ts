import Runtime from "./WebSharper.Core.JavaScript/Runtime.js"
Runtime.ScriptBasePath="/Scripts/";
import { Iter as Iter_2, GetOptional, CreateFuncWithArgs, DeleteEmptyFields, Create as Create_6, Lazy, Iterate, MarkResizable, SetOptional } from "./WebSharper.Core.JavaScript/Runtime.js"
interface IControlBody {
  ReplaceInDom(a:Node):void
}
interface IEnumerable<T0>extends IEnumerable_1 { }
interface IEnumerator {
  MoveNext():boolean
}
interface IEnumerator_1<T0>extends IEnumerator, IDisposable {
  get Current():T0
}
function isIDisposable_1(x):x is IDisposable {
  return"Dispose"in x;
}
interface IDisposable {
  Dispose():void
}
interface Storage<T0>{
  SAppend(a:T0, b:(T0)[]):(T0)[]
  SInit():(T0)[]
  SRemoveIf(a:((a:T0) => boolean), b:(T0)[]):(T0)[]
  SSetAt(a:number, b:T0, c:(T0)[]):(T0)[]
}
interface Interpolation<T0>{
  Interpolate(a:number, b:T0, c:T0):T0
}
interface IAttrNode {
  NGetChangeAnim(a:Element):Anim_1
  NGetEnterAnim(a:Element):Anim_1
  NGetExitAnim(a:Element):Anim_1
  NSync(a:Element):void
  get NChanged():(() => Snap<void>)
}
interface IEnumerable_1 { }
interface ISnap { }
interface IObservable<T0>{
  Subscribe(a:IObserver<T0>):IDisposable
}
interface IComparable<T0>{
  CompareTo(a:T0):number
}
interface IComparable_1 {
  CompareTo0(a):number
}
interface IObserver<T0>{
  OnCompleted():void
  OnError(a:Error):void
  OnNext(a:T0):void
}
function Main_1():void {
  restoreTheme_1();
  const tr=Doc.Element("button", [Class_1("btn theme-toggle"), Attr_1.Create("title", "Switch between the light and dark theme"), Handler_1<MouseEvent>("click", (a?) =>(a_1?) => toggleTheme_1())], [(((Doc.TextView(themeLabel_1()))as any)as Doc)]);
  LoadLocalTemplates_1("");
  Doc.RunById("theme-slot", (((tr as Doc)as any)as Doc));
  const _1:Doc=greetingDemo_1();
  LoadLocalTemplates_1("");
  Doc.RunById("demo-greeting", ((_1 as any)as Doc));
  const _2:Doc=dataflowDemo_1();
  LoadLocalTemplates_1("");
  Doc.RunById("demo-dataflow", ((_2 as any)as Doc));
  const _3:Doc=listDemo_1();
  LoadLocalTemplates_1("");
  Doc.RunById("demo-list", ((_3 as any)as Doc));
  const _4:Doc=animationDemo_1();
  LoadLocalTemplates_1("");
  Doc.RunById("demo-animation", ((_4 as any)as Doc));
  const _5:Doc=formDemo_1();
  LoadLocalTemplates_1("");
  Doc.RunById("demo-form", ((_5 as any)as Doc));
  const _6:Doc=popoverDemo_1();
  LoadLocalTemplates_1("");
  Doc.RunById("demo-popover", ((_6 as any)as Doc));
  const _7:Doc=templateDemo_1();
  LoadLocalTemplates_1("");
  Doc.RunById("demo-template", ((_7 as any)as Doc));
  RunTests_1(([VarTest_1(), ViewTest_1(), ListModelTest_1(), SerializerTest_1(), EltTest_1(), InputTest_1(), AttrTest_1(), DocTest_1(), LensAndSubmitterTest_1()]as IEnumerable<{name:string,run:((a?:void) => void)}>)).ReplaceInDom(((globalThis.document.querySelector("#main"))as Node));
}
function restoreTheme_1():void {
  let saved:string;
  try {
    saved=globalThis.localStorage.getItem(themeStorageKey_1());
  }
  catch(m){
    saved=null;
  }
  if(saved=="dark"||saved=="light")theme_1().Set(saved);
  applyTheme_1();
}
function toggleTheme_1():void {
  theme_1().Set(theme_1().Get()=="dark"?"light":"dark");
  try {
    globalThis.localStorage.setItem(themeStorageKey_1(), theme_1().Get());
  }
  catch(m){
  }
  applyTheme_1();
}
function themeLabel_1():(() => Snap<string>) {
  return _c_1.themeLabel;
}
function greetingDemo_1():Doc {
  const name:Var<string>=_c_3.Create_1<string>("WebSharper");
  const trimmed:(() => Snap<string>)=Map_5<string, string>((n:string) => Trim_1(((n as any)as string)), name.View);
  const greeting:(() => Snap<string>)=Map_5<string, string>((n:string) => n==""?"Hello, stranger!":"Hello, "+n+"!", trimmed);
  return((Doc.Element("div", [Class_1("demo")], [formField_1("Your name", (((Doc.Input([Attr_1.Create("class", "input"), Attr_1.Create("placeholder", "Type a name\u2026")], name))as any)as Doc)), ((Doc.Element("div", [Class_1("actions")], [((Doc.Element("button", [Class_1("btn"), Handler_1<MouseEvent>("click", (a?) =>(a_1?) => name.Set("WebSharper"))], [Doc.TextNode("Reset")]))as Doc), ((Doc.Element("button", [Class_1("btn btn-primary"), Handler_1<MouseEvent>("click", (a?) =>(a_1?) => name.Set("Reactive F#"))], [Doc.TextNode("Use an example")]))as Doc)]))as Doc), ((Doc.Element("p", [Class_1("greeting"), DynamicClassPred_1("is-empty", Map_5<string, boolean>((n:string) => n=="", trimmed))], [(((Doc.TextView(greeting))as any)as Doc)]))as Doc), ((Doc.Element("span", [Class_1("pill")], [(((Doc.TextView(Map_5<string, string>((n:string) => String(n.length)+" characters", name.View)))as any)as Doc)]))as Doc)]))as Doc);
}
function dataflowDemo_1():Doc {
  const first:Var<string>=_c_3.Create_1<string>("Ada");
  const last:Var<string>=_c_3.Create_1<string>("Lovelace");
  const fullName:(() => Snap<string>)=Map2_2<string, string, string>((_1, _2) => Trim_1((((Trim_1(((_1 as any)as string))+" "+Trim_1(((_2 as any)as string)))as any)as string)), first.View, last.View);
  const complete:(() => Snap<boolean>)=Map2_2<string, string, boolean>((_1, _2) => Trim_1(((_1 as any)as string))!=""&&Trim_1(((_2 as any)as string))!="", first.View, last.View);
  const initials:(() => Snap<string>)=Map2_2<string, string, string>((_1, _2) => {
    const initial=(s:string) => Trim_1(((s as any)as string))==""?"?":SubstringChecked_1((((Trim_1(((s as any)as string)))as any)as string), 0, 1).toUpperCase();
    return initial(_1)+initial(_2);
  }, first.View, last.View);
  return((Doc.Element("div", [Class_1("demo")], [((Doc.Element("div", [Class_1("form-grid")], [formField_1("First name", (((Doc.Input([Attr_1.Create("class", "input")], first))as any)as Doc)), formField_1("Last name", (((Doc.Input([Attr_1.Create("class", "input")], last))as any)as Doc))]))as Doc), ((Doc.Element("div", [Class_1("profile-card"), DynamicClassPred_1("is-complete", complete)], [((Doc.Element("div", [Class_1("avatar")], [(((Doc.TextView(initials))as any)as Doc)]))as Doc), ((Doc.Element("div", [Class_1("profile-text")], [((Doc.Element("strong", [], [(((Doc.TextView(fullName))as any)as Doc)]))as Doc), ((Doc.Element("p", [Class_1("hint")], [(((Doc.TextView(Map_5<boolean, string>((ok:boolean) => ok?"Both fields are filled in \u2014 ready to submit.":"Fill in both fields to complete the profile.", complete)))as any)as Doc)]))as Doc)]))as Doc)]))as Doc)]))as Doc);
}
function listDemo_1():Doc {
  const tasks:ListModel<string, DemoTask>=Create_3<string, DemoTask>((t:DemoTask) => t.Name, ((ofArray_1([New_11("Reactive dataflow", _c_3.Create_1<boolean>(true)), New_11("Keyed list rendering", _c_3.Create_1<boolean>(false)), New_11("Type-safe DOM", _c_3.Create_1<boolean>(false))]))as IEnumerable<DemoTask>));
  const newTask:Var<string>=_c_3.Create_1<string>("");
  const addTask=() => {
    const name:string=Trim_1((((newTask.Get())as any)as string));
    if(name!=""&&!tasks.ContainsKey(name)){
      tasks.Append(New_11(name, _c_3.Create_1<boolean>(false)));
      newTask.Set("");
    }
  };
  const doneCount:(() => Snap<number>)=Map_5<IEnumerable<boolean>, number>((flags:IEnumerable<boolean>) => length_2(filter_3<boolean>((x:boolean) => x, flags)), Join_2(MapCached_1<IEnumerable<(() => Snap<boolean>)>, (() => Snap<IEnumerable<boolean>>)>(Sequence_2, MapSeqCachedBy_1<DemoTask, (() => Snap<boolean>), string, any>(tasks.key, (t:DemoTask) => t.Done.View, (((tasks.u0076ar.View)as any)as (() => Snap<any>))))));
  return((Doc.Element("div", [Class_1("demo")], [((Doc.Element("div", [Class_1("toolbar")], [(((Doc.Input([Attr_1.Create("class", "input"), Attr_1.Create("placeholder", "Add an item\u2026"), Handler_1<KeyboardEvent>("keydown", (a?) =>(ev:KeyboardEvent) => ev.key=="Enter"?addTask():void 0)], newTask))as any)as Doc), ((Doc.Element("button", [Class_1("btn btn-primary"), Handler_1<MouseEvent>("click", (a?) =>(a_1?) => addTask())], [Doc.TextNode("Add")]))as Doc), ((Doc.Element("span", [Class_1("spacer")], []))as Doc), ((Doc.Element("span", [Class_1("pill")], [(((Doc.TextView(Map_5<number, string>((n:number) => String(n)+" item(s)", tasks.LengthAsView)))as any)as Doc)]))as Doc), ((Doc.Element("span", [Class_1("pill")], [(((Doc.TextView(Map_5<number, string>((n:number) => String(n)+" done", doneCount)))as any)as Doc)]))as Doc)]))as Doc), ((Doc.Element("ul", [Class_1("task-list")], [(((Doc.ConvertBy<DemoTask, string, any>(tasks.key, ((((t:DemoTask) =>((Doc.Element("li", [Class_1("task"), DynamicClassPred_1("is-done", t.Done.View)], [(((Doc.CheckBox([], t.Done))as any)as Doc), ((Doc.Element("span", [Class_1("task-name")], [Doc.TextNode(t.Name)]))as Doc), ((Doc.Element("button", [Class_1("icon-btn"), Attr_1.Create("title", "Remove"), Handler_1<MouseEvent>("click", (a?) =>(a_1?) => tasks.RemoveByKey(t.Name))], [Doc.TextNode("×")]))as Doc)]))as Doc))as any)as ((a:DemoTask) => Doc)), (((tasks.u0076ar.View)as any)as (() => Snap<any>))))as any)as Doc)]))as Doc)]))as Doc);
}
function animationDemo_1():Doc {
  const position:Var<number>=_c_3.Create_1<number>(0);
  const a:Interpolation<number>=get_Double_1();
  const a_1:Easing=Easing.Custom((x:number) => x);
  const linear:((a:number) => ((a:number) => {Compute:((a:number) => number),Duration:number}))=(s:number) =>(e:number) => Simple_1<number>(a, a_1, 360, s, e);
  const a_2:Interpolation<number>=get_Double_1();
  const a_3:Easing=Easing.CubicInOut;
  const cubic:((a:number) => ((a:number) => {Compute:((a:number) => number),Duration:number}))=(s:number) =>(e:number) => Simple_1<number>(a_2, a_3, 360, s, e);
  const transition:Trans<number>=Exit_1<number>((x:number) =>(cubic(x))(x+18), Enter_1<number>((x:number) =>(cubic(x-18))(x), Create_4<number>((_1, _2) =>(linear(_1))(_2))));
  return((Doc.Element("div", [Class_1("demo")], [((Doc.Element("div", [Class_1("stage")], [((Doc.Element("div", [Class_1("slider"), AnimatedStyle_1<number>("left", transition, position.View, (p:number) => p.toFixed(1)+"%")], [(((Doc.TextView(Map_5<number, string>((p:number) => p>0?"On":"Off", position.View)))as any)as Doc)]))as Doc)]))as Doc), ((Doc.Element("div", [Class_1("actions")], [((Doc.Element("button", [Class_1("btn btn-primary"), Handler_1<MouseEvent>("click", (a_4?) =>(a_5?) => position.Set(position.Get()>0?0:55))], [Doc.TextNode("Toggle position")]))as Doc)]))as Doc), ((Doc.Element("p", [Class_1("hint")], [Doc.TextNode("Driven by Attr.AnimatedStyle with a Trans built from Anim.Simple and Easing.CubicInOut.")]))as Doc)]))as Doc);
}
function formDemo_1():Doc {
  const settings:Var<DemoSettings>=_c_3.Create_1<DemoSettings>(New_12(New_13("Ada Lovelace", "2026-11-21"), "#4f46e5", 70, true));
  const password:Var<string>=_c_3.Create_1<string>("hunter2");
  const plan:Var<Plan>=_c_3.Create_1<Plan>(Pro_1);
  const files:Var<(any)[]>=_c_3.Create_1<File[]>([]);
  const displayName:Var<string>=_c_3.Lens<DemoSettings, string>(settings, (s:DemoSettings) => s.Profile.DisplayName, (_1, _2) => New_12(New_13(_2, _1.Profile.Date), _1.Accent, _1.Volume, _1.Subscribe));
  const date:Var<string>=_c_3.Lens<DemoSettings, string>(settings, (s:DemoSettings) => s.Profile.Date, (_1, _2) => New_12(New_13(_1.Profile.DisplayName, _2), _1.Accent, _1.Volume, _1.Subscribe));
  const accent:Var<string>=_c_3.Lens<DemoSettings, string>(settings, (s:DemoSettings) => s.Accent, (_1, _2) => New_12(_1.Profile, _2, _1.Volume, _1.Subscribe));
  const volume:Var<number>=_c_3.Lens<DemoSettings, number>(settings, (s:DemoSettings) => s.Volume, (_1, _2) => New_12(_1.Profile, _1.Accent, _2, _1.Subscribe));
  const subscribe:Var<boolean>=_c_3.Lens<DemoSettings, boolean>(settings, (s:DemoSettings) => s.Subscribe, (_1, _2) => New_12(_1.Profile, _1.Accent, _1.Volume, _2));
  const accentView:(() => Snap<string>)=accent.View;
  const settingsView:(() => Snap<DemoSettings>)=settings.View;
  return((Doc.Element("div", [Class_1("demo")], [((Doc.Element("div", [Class_1("form-grid")], [formField_1("Display name", (((Doc.Input([Attr_1.Create("class", "input")], displayName))as any)as Doc)), formField_1("Accent", (((Doc.ColorInput([Attr_1.Create("class", "input color-input")], accent))as any)as Doc)), formField_1("Password", (((Doc.PasswordBox([Attr_1.Create("class", "input")], password))as any)as Doc)), formField_1("Sign-up date", (((Doc.DateInput([Attr_1.Create("class", "input")], date))as any)as Doc)), formField_1("Volume", ((Doc.Element("div", [Class_1("range-row")], [(((Doc.RangeInput([Class_1("range")], volume))as any)as Doc), ((Doc.Element("span", [Class_1("pill")], [(((Doc.TextView(Map_5<number, string>((v:number) => String(v)+"%", volume.View)))as any)as Doc)]))as Doc)]))as Doc)), formField_1("Plan", (((Doc.Select<Plan>([Attr_1.Create("class", "input")], planText_1, ofArray_1([Free_1, Pro_1, Team_1]), plan))as any)as Doc)), formField_1("Notifications", ((Doc.Element("label", [Class_1("check")], [(((Doc.CheckBox([], subscribe))as any)as Doc), Doc.TextNode("Email me about updates")]))as Doc)), formField_1("Attachments", ((Doc.Element("div", [Class_1("range-row")], [(((Doc.FileInput([Class_1("file-input")], files))as any)as Doc), ((Doc.Element("span", [Class_1("pill")], [(((Doc.TextView(Map_5<File[], string>((fs:(any)[]) => String(length_3<any>(((fs as any)as any[])))+" file(s)", files.View)))as any)as Doc)]))as Doc)]))as Doc))]))as Doc), ((Doc.Element("div", [Class_1("preview-card"), DynamicStyle_1("border-color", accentView), DynamicStyle_1("background", Map_5<string, string>((c:string) => c+"18", accentView))], [((Doc.Element("span", [Class_1("preview-accent"), DynamicStyle_1("background", accentView)], []))as Doc), ((Doc.Element("div", [], [((Doc.Element("strong", [], [(((Doc.TextView(Map_5<DemoSettings, string>((s:DemoSettings) => Trim_1((((s.Profile.DisplayName)as any)as string))==""?"Unnamed profile":s.Profile.DisplayName, settingsView)))as any)as Doc)]))as Doc), ((Doc.Element("p", [Class_1("hint")], [(((Doc.TextView(Map2_2<DemoSettings, Plan, string>((_1, _2) => toSafe_1(planText_1(_2))+" plan · volume "+String(_1.Volume)+"% · "+toSafe_1(_1.Subscribe?"notifications on":"notifications off"), settingsView, plan.View)))as any)as Doc)]))as Doc), ((Doc.Element("p", [Class_1("hint")], [(((Doc.TextView(Map2_2<string, string, string>((_1, _2) => _1.length===0?"No password set.":String(_1.length)+"-character password · date "+toSafe_1(_2), password.View, date.View)))as any)as Doc)]))as Doc)]))as Doc)]))as Doc)]))as Doc);
}
function popoverDemo_1():Doc {
  return((Doc.Element("div", [Class_1("demo")], [((Doc.Element("button", [Class_1("btn btn-primary"), Attr_1.Create("popovertarget", "demo-popover-panel"), Attr_1.Create("popovertargetaction", "toggle")], [Doc.TextNode("Toggle popover")]))as Doc), ((Doc.Element("div", [Attr_1.Create("id", "demo-popover-panel"), Attr_1.Create("popover", "auto"), Class_1("popover-card")], [((Doc.Element("h3", [], [Doc.TextNode("Native popovers")]))as Doc), ((Doc.Element("p", [], [Doc.TextNode("A top-layer element toggled declaratively with "), ((Doc.Element("code", [], [Doc.TextNode("popovertarget")]))as Doc), Doc.TextNode(".")]))as Doc)]))as Doc), ((Doc.Element("p", [Class_1("hint")], [Doc.TextNode("Click the button to open the panel; click outside it (or press Escape) to dismiss.")]))as Doc)]))as Doc);
}
function templateDemo_1():Doc {
  LoadLocalTemplates_1("local");
  const value:Var<string>=_c_3.Create_1<string>("initial");
  return(((NamedTemplate_1("local", ((Some_1<string>("testtemplate"))as FSharpOption<string>), [((new Elt("input", (((Doc.Input([Attr_1.Create("class", "input")], value))as any)as Doc)))as TemplateHole), ((new Elt("value", (((Doc.TextView(value.View))as any)as Doc)))as TemplateHole), ((new Elt("item", (((NamedTemplate_1("local", ((Some_1<string>("item"))as FSharpOption<string>), [((new Text_1("text", "This item comes from a nested runtime template."))as TemplateHole)]))as any)as Doc)))as TemplateHole)]))as any)as Doc);
}
function VarTest_1():{name:string,run:((a?:void) => void)} {
  return _c_1.VarTest;
}
function ViewTest_1():{name:string,run:((a?:void) => void)} {
  return _c_1.ViewTest;
}
function ListModelTest_1():{name:string,run:((a?:void) => void)} {
  return _c_1.ListModelTest;
}
function SerializerTest_1():{name:string,run:((a?:void) => void)} {
  return _c_1.SerializerTest;
}
function EltTest_1():{name:string,run:((a?:void) => void)} {
  return _c_1.EltTest;
}
function InputTest_1():{name:string,run:((a?:void) => void)} {
  return _c_1.InputTest;
}
function AttrTest_1():{name:string,run:((a?:void) => void)} {
  return _c_1.AttrTest;
}
function DocTest_1():{name:string,run:((a?:void) => void)} {
  return _c_1.DocTest;
}
function LensAndSubmitterTest_1():{name:string,run:((a?:void) => void)} {
  return _c_1.LensAndSubmitterTest;
}
function themeStorageKey_1():string {
  return _c_1.themeStorageKey;
}
function theme_1():Var<string> {
  return _c_1.theme;
}
function applyTheme_1():void {
  globalThis.document.documentElement.setAttribute("data-theme", theme_1().Get());
}
function formField_1(labelText:string, control:Doc):Doc {
  return((Doc.Element("label", [Class_1("field")], [((Doc.Element("span", [Class_1("field-label")], [Doc.TextNode(labelText)]))as Doc), control]))as Doc);
}
function planText_1(p:Plan):string {
  return p.$==1?"Pro":p.$==2?"Team":"Free";
}
function mount_1(doc:Doc):Element {
  const host:Element=globalThis.document.createElement("div");
  globalThis.document.body.appendChild((host as Node));
  LoadLocalTemplates_1("");
  Doc.Run(host, ((doc as any)as Doc));
  return host;
}
function afterUpdate_1<T0>(f:((a?:void) => T0)){
  const f_1=() => {
    const f_2=() =>(((Return_1<T0>(f()))as any)as ((a:AsyncBody<T0>) => void));
    return(((Bind_2<any, any>((((((Sleep_1(50))as any)as ((a:AsyncBody<void>) => void))as any)as ((a:AsyncBody<any>) => void)), (_1, _2) =>((((f_2 as any)as ((a:any) => ((a:AsyncBody<any>) => void))))(_1))(_2)))as any)as ((a:AsyncBody<T0>) => void));
  };
  return(((Delay_1<any>((_1, _2) =>((((f_1 as any)as ((a?:void) => ((a:AsyncBody<any>) => void))))(_1))(_2)))as any)as ((a:AsyncBody<T0>) => void));
}
function trigger_1(el:Element, eventName:string):void {
  el.dispatchEvent(new Event(eventName, {}));
}
function unmount_1(host:Element):void {
  host.parentNode.removeChild((host as Node));
}
function isChecked_1(el:Element):boolean {
  return((el as any)).checked;
}
function selectedIndices_1(el:Element):FSharpList<number> {
  const options:NodeList=el.querySelectorAll("option");
  const l=FSharpList_1.Cons<number>(void 0, void 0);
  let last=(l as FSharpList<number>);
  for(const i of Iter_2(range_1<number>(0, options.length-1|0)))if((((options[i])as any)).selected){
    const c=((FSharpList_1.Cons<number>(i, void 0))as FSharpList<number>);
    last.$1=c;
    last=c;
  }
  last.$1=FSharpList_1.Empty;
  return((l as FSharpList<number>)).$1;
}
function Class_1(name:string):Attr_T {
  return ClassPred_1(name, true);
}
function ClassPred_1(name:string, isSet:boolean):Attr_T {
  return((((Attr_1.A3((el:Element) => {
    if(isSet)AddClass_1(el, name);
    else RemoveClass_1(el, name);
  }))as Attr_T)as any)as Attr_T);
}
function Handler_1<T0 extends Event>(name:string, callback:((a:Element) => ((a:T0) => void))):Attr_T {
  return((((Attr_1.A3((el:Element) => {
    el.addEventListener(name, (o:Event) =>((((callback(el))as any)as ((a:Event) => void)))(o), false);
  }))as Attr_T)as any)as Attr_T);
}
function DynamicClassPred_1(name:string, view:(() => Snap<boolean>)):Attr_T {
  return(((Dynamic_2<boolean>(view, (el:Element) =>(v:boolean) => v?AddClass_1(el, name):RemoveClass_1(el, name)))as any)as Attr_T);
}
function AnimatedStyle_1<T0>(name:string, tr:Trans<T0>, view:(() => Snap<T0>), attr_1:((a:T0) => string)):Attr_T {
  return(((Animated_1<T0>(tr, view, (el:Element) =>(v:T0) => {
    const value=attr_1(v);
    return((el as any)).style.setProperty(name, value);
  }))as any)as Attr_T);
}
function DynamicStyle_1(name:string, view:(() => Snap<string>)):Attr_T {
  return(((Dynamic_2<string>(view, (el:Element) =>(v:string) =>((el as any)).style.setProperty(name, v)))as any)as Attr_T);
}
function Style_1(name:string, value:string):Attr_T {
  return((((Attr_1.A3((el:Element) => {
    ((el as any)).style.setProperty(name, value);
  }))as Attr_T)as any)as Attr_T);
}
function Prop_1<T0>(name:string, value:T0):Attr_T {
  return((((Attr_1.A3((el:Element) => {
    ((el as any))[name]=(value as any);
  }))as Attr_T)as any)as Attr_T);
}
function DynamicProp_1<T0>(name:string, view:(() => Snap<T0>)):Attr_T {
  return(((Dynamic_2<T0>(view, (el:Element) =>(v:T0) => {
    ((el as any))[name]=(v as any);
  }))as any)as Attr_T);
}
function Dynamic_3(name:string, view:(() => Snap<string>)):Attr_T {
  return(((Dynamic_2<string>(view, (el:Element) =>(v:string) => el.setAttribute(name, v)))as any)as Attr_T);
}
function DynamicBool_1(name:string, boolview:(() => Snap<boolean>)):Attr_T {
  return(((Dynamic_2<boolean>(boolview, (_1:Element) =>(_2:boolean) => _2?_1.setAttribute(name, ""):_1.removeAttribute(name)))as any)as Attr_T);
}
function Value_1(var_1:Var<string>):Attr_T {
  return ValueWith_1<string>(StringApply_1(), var_1);
}
function Checked_1(var_1:Var<boolean>):Attr_T {
  return ValueWith_1<boolean>(BoolCheckedApply_1(), var_1);
}
function IntValueUnchecked_1(var_1:Var<number>):Attr_T {
  return ValueWith_1<number>(IntApplyUnchecked_1(), var_1);
}
function FileValue_1(var_1:Var<(any)[]>):Attr_T {
  return ValueWith_1<File[]>(FileApplyUnchecked_1(), var_1);
}
function IntValue_1(var_1:Var<CheckedInput<number>>):Attr_T {
  return ValueWith_1<CheckedInput<number>>(IntApplyChecked_1(), var_1);
}
function ValueWith_1<T0>(bind:((a:Var<T0>) => [((a:Element) => void), ((a:Element) => ((a:FSharpOption<T0>) => void)), (() => Snap<FSharpOption<T0>>)]), var_1:Var<T0>):Attr_T {
  const p:[((a:Element) => void), ((a:Element) => ((a:FSharpOption<T0>) => void)), (() => Snap<FSharpOption<T0>>)]=bind(var_1);
  return(((AppendTree_1(((((((Attr_1.A3(p[0]))as Attr_T)as any)as Attr_T)as any)as Attr_T), (((DynamicCustom_1<FSharpOption<T0>>(p[1], p[2]))as any)as Attr_T)))as any)as Attr_T);
}
function OnAfterRender_1(callback:((a:Element) => void)):Attr_T {
  return((((Attr_1.A4(callback))as Attr_T)as any)as Attr_T);
}
function DynamicCustom_1<T0>(set_2:((a:Element) => ((a:T0) => void)), view:(() => Snap<T0>)):Attr_T {
  return(((Dynamic_2<T0>(view, set_2))as any)as Attr_T);
}
class Object_1 {
  Equals(obj):boolean {
    return this===obj;
  }
  GetHashCode():number {
    return -1;
  }
}
class attr extends Object_1 { }
function FailWith_1<T0>(msg:string):T0 {
  throw new Error(msg);
}
function range_1<T0>(min:T0, max_2:T0):IEnumerable<T0> {
  const count:number=1+((max_2 as any)as number)-((min as any)as number);
  return count<=0?(([]as any)as IEnumerable<T0>):init_4<T0>(((count as any)as number), (x:number) =>(((x+((min as any)as number))as any)as T0));
}
function toStr_1(x):string {
  return x==null?"":typeof x=="boolean"?((x as any)as boolean)?"True":"False":String(x);
}
function KeyValue_1<T0, T1>(kvp:{K:T0,V:T1}):[T0, T1] {
  return[kvp.K, kvp.V];
}
function RunTests_1(tests:IEnumerable<{name:string,run:((a?:void) => void)}>):IControlBody {
  return((new RunnerControlBody(() => {
    const e:IEnumerator_1<{name:string,run:((a?:void) => void)}>=Get_2<{name:string,run:((a?:void) => void)}>(((tests as any)as IEnumerable<{name:string,run:((a?:void) => void)}>));
    try {
      while(e.MoveNext())
        {
          const t:{name:string,run:((a?:void) => void)}=e.Current;
          globalThis.QUnit.module(t.name);
          t.run();
        }
    }
    finally {
      if(typeof(e as any)=="object"&&isIDisposable_1((e as any)))(((e as any)as IDisposable)).Dispose();
    }
  }))as IControlBody);
}
function Equals_1<T0>(a:T0, b:T0):boolean {
  if(a===b)return true;
  else {
    const m:any=typeof(a as any);
    if(m=="object"){
      if(a===null||a===void 0||b===null||b===void 0||!Equals_1<any>(typeof(b as any), "object"))return false;
      else if("Equals"in(a as any))return((a as any)).Equals((b as any));
      else if("Equals"in(b as any))return false;
      else if((a as any)instanceof Array&&(b as any)instanceof Array)return arrayEquals_1(((a as any)as (any)[]), ((b as any)as (any)[]));
      else if((a as any)instanceof Date&&(b as any)instanceof Date)return dateEquals_1<T0, T0>(a, b);
      else if(typeof((a as any)).comparedTo=="function"&&typeof((b as any)).comparedTo=="function")return((a as any)).comparedTo((b as any))===0;
      else {
        let k;
        let eqR:boolean=true;
        for(var k_2 in(a as any))if(((k_3:string) => {
          eqR=!((a as any)).hasOwnProperty(k_3)||((b as any)).hasOwnProperty(k_3)&&Equals_1<any>(((a as any))[k_3], ((b as any))[k_3]);
          return!eqR;
        })(k_2))break;
        if(eqR){
          let k_1;
          for(var k_3 in(b as any))if(((k_4:string) => {
            eqR=!((b as any)).hasOwnProperty(k_4)||((a as any)).hasOwnProperty(k_4);
            return!eqR;
          })(k_3))break;
        }
        return eqR;
      }
    }
    else return m=="function"&&("$Func"in(a as any)?((a as any)).$Func===((b as any)).$Func&&((a as any)).$Target===((b as any)).$Target:"$Invokes"in(a as any)&&"$Invokes"in(b as any)&&arrayEquals_1(((a as any)).$Invokes, ((b as any)).$Invokes));
  }
}
function arrayEquals_1(a:(any)[], b:(any)[]):boolean {
  let eq:boolean, i:number;
  if(length_3<any>(((a as any)as any[]))===length_3<any>(((b as any)as any[]))){
    eq=true;
    i=0;
    while(eq&&i<length_3<any>(((a as any)as any[])))
      {
        !Equals_1<any>(get_1<any>(a, i), get_1<any>(b, i))?eq=false:void 0;
        i=i+1|0;
      }
    return eq;
  }
  else return false;
}
function dateEquals_1<T0, T1>(a:T0, b:T1):boolean {
  return((a as any)).getTime()===((b as any)).getTime();
}
function Hash_1<T0>(o:T0):number {
  const m:any=typeof(o as any);
  return m=="function"?0:m=="boolean"?((o as any)as boolean)?1:0:m=="number"?((o as any)as number):m=="string"?hashString_1(((o as any)as string)):m=="object"?o==null?0:(o as any)instanceof Array?hashArray_1(((o as any)as (any)[])):typeof((o as any)).comparedTo=="function"?hashString_1(toStr_1(o)):hashObject_1((o as any)):m=="bigint"?hashString_1(toStr_1(o)):m=="symbol"?hashString_1(((o as any)).description):0;
}
function Compare_1<T0>(a:T0, b:T0):number {
  if(a===b)return 0;
  else {
    const m:any=typeof(a as any);
    switch(m=="boolean"?1:m=="number"?1:m=="bigint"?1:m=="string"?1:m=="object"?2:m=="function"?3:m=="symbol"?4:0){
      case 0:
        return typeof(b as any)=="undefined"?0:-1;
      case 1:
        return a<b?-1:a>b?1:a===a?1:b===b?-1:0;
      case 2:
        if(a===null)return -1;
        else if(b===null)return 1;
        else if("CompareTo"in(a as any))return(((((a as any)as (IComparable<T0> | number | string | boolean | bigint | Date))as any)as IComparable<T0>)).CompareTo(b);
        else if("CompareTo0"in(a as any))return(((((a as any)as (IComparable_1 | number | string | boolean | bigint | Date))as any)as IComparable_1)).CompareTo0((b as any));
        else if((a as any)instanceof Array&&(b as any)instanceof Array)return compareArrays_1(((a as any)as (any)[]), ((b as any)as (any)[]));
        else if((a as any)instanceof Date&&(b as any)instanceof Date)return compareDates_1((a as any), (b as any));
        else if(typeof((a as any)).comparedTo=="function"&&typeof((b as any)).comparedTo=="function")return((a as any)).comparedTo((b as any));
        else {
          let k;
          let cmp:number=0;
          for(var k_2 in(a as any))if(((k_3:string) =>!((a as any)).hasOwnProperty(k_3)?false:!((b as any)).hasOwnProperty(k_3)?(cmp=1,true):(cmp=Compare_1<any>(((a as any))[k_3], ((b as any))[k_3]),cmp!==0))(k_2))break;
          if(cmp===0){
            let k_1;
            for(var k_3 in(b as any))if(((k_4:string) =>!((b as any)).hasOwnProperty(k_4)?false:!((a as any)).hasOwnProperty(k_4)&&(cmp=-1,true))(k_3))break;
          }
          return cmp;
        }
        break;
      case 3:
        return FailWith_1<number>("Cannot compare function values.");
      case 4:
        return FailWith_1<number>("Cannot compare symbol values.");
    }
  }
}
function hashString_1(s:string):number {
  let hash:number;
  if(s===null)return 0;
  else {
    hash=5381;
    for(let i=0, _1=s.length-1|0;i<=_1;i++)hash=hashMix_1(hash, s[i].charCodeAt(0));
    return hash;
  }
}
function hashArray_1(o:(any)[]):number {
  let h:number=-34948909;
  for(let i=0, _1=length_3<any>(((o as any)as any[]))-1|0;i<=_1;i++)h=hashMix_1(h, Hash_1<any>(get_1<any>(o, i)));
  return h;
}
function hashObject_1(o):number {
  if("GetHashCode"in o)return o.GetHashCode();
  else {
    let k;
    let h:number=0;
    for(var k_1 in o)if(((key:string) => {
      h=hashMix_1(hashMix_1(h, hashString_1(key)), Hash_1<any>(o[key]));
      return false;
    })(k_1))break;
    return h;
  }
}
function compareArrays_1(a:(any)[], b:(any)[]):number {
  let cmp:number, i:number;
  if(length_3<any>(((a as any)as any[]))<length_3<any>(((b as any)as any[])))return -1;
  else if(length_3<any>(((a as any)as any[]))>length_3<any>(((b as any)as any[])))return 1;
  else {
    cmp=0;
    i=0;
    while(cmp===0&&i<length_3<any>(((a as any)as any[])))
      {
        cmp=Compare_1<any>(get_1<any>(a, i), get_1<any>(b, i));
        i=i+1|0;
      }
    return cmp;
  }
}
function compareDates_1(a, b):number {
  return Compare_1<number>(a.getTime(), b.getTime());
}
function hashMix_1(x:number, y:number):number {
  return((x<<5)+x|0)+y|0;
}
abstract class Var<T0>extends Object_1 {
  abstract get View():(() => Snap<T0>)
  abstract get Id():string
  abstract UpdateMaybe(_1:((a:T0) => FSharpOption<T0>)):void
  abstract Update(_1:((a:T0) => T0)):void
  abstract SetFinal(_1:T0):void
  abstract Set(_1:T0):void
  abstract Get():T0
}
function LoadLocalTemplates_1(baseName:string):void {
  !LocalTemplatesLoaded_1()?(set_LocalTemplatesLoaded_1(true),LoadNestedTemplates_1(globalThis.document.body, "")):void 0;
  LoadedTemplates_1().set_Item(baseName, LoadedTemplateFile_1(""));
}
function LocalTemplatesLoaded_1():boolean {
  return _c_5.LocalTemplatesLoaded;
}
function set_LocalTemplatesLoaded_1(_1:boolean):void {
  _c_5.LocalTemplatesLoaded=_1;
}
function LoadNestedTemplates_1(root:Element, baseName:string):void {
  const loadedTpls:Dictionary<string, Element>=LoadedTemplateFile_1(baseName);
  const rawTpls:Dictionary<string, Element>=new Dictionary<string, Element>("New");
  const wsTemplates:NodeList=root.querySelectorAll("[ws-template]");
  for(let i=0, _1=wsTemplates.length-1|0;i<=_1;i++){
    const node=wsTemplates[i];
    const name:string=(((node as any)as Element)).getAttribute("ws-template").toLowerCase();
    (((node as any)as Element)).removeAttribute("ws-template");
    rawTpls.set_Item(name, FakeRootSingle_1(((node as any)as Element)));
  }
  const wsChildrenTemplates:NodeList=root.querySelectorAll("[ws-children-template]");
  for(let i_1=0, _2=wsChildrenTemplates.length-1|0;i_1<=_2;i_1++){
    const node_1=wsChildrenTemplates[i_1];
    const name_1:string=(((node_1 as any)as Element)).getAttribute("ws-children-template").toLowerCase();
    (((node_1 as any)as Element)).removeAttribute("ws-children-template");
    rawTpls.set_Item(name_1, FakeRoot_1(((node_1 as any)as Element)));
  }
  const html5TemplateBasedTemplates:NodeList=root.querySelectorAll("template[id]");
  for(let i_2=0, _3=html5TemplateBasedTemplates.length-1|0;i_2<=_3;i_2++){
    const node_2=html5TemplateBasedTemplates[i_2];
    rawTpls.set_Item((((node_2 as any)as HTMLTemplateElement)).getAttribute("id").toLowerCase(), FakeRootFromHTMLTemplate_1(((node_2 as any)as HTMLTemplateElement)));
  }
  const html5TemplateBasedTemplates_1:NodeList=root.querySelectorAll("template[name]");
  for(let i_3=0, _4=html5TemplateBasedTemplates_1.length-1|0;i_3<=_4;i_3++){
    const node_3=html5TemplateBasedTemplates_1[i_3];
    rawTpls.set_Item((((node_3 as any)as HTMLTemplateElement)).getAttribute("name").toLowerCase(), FakeRootFromHTMLTemplate_1(((node_3 as any)as HTMLTemplateElement)));
  }
  const instantiated:HashSet<string>=new HashSet<string>("New");
  function prepareTemplate(name_2:string){
    if(!loadedTpls.ContainsKey(name_2)){
      let o:Element=null;
      const m:[boolean, Element]=([rawTpls.TryGetValue(name_2, {get:() => o, set:(v:Element) => {
        o=v;
      }}), o]as [boolean, Element]);
      if(m[0]){
        instantiated.SAdd(name_2);
        rawTpls.RemoveKey(name_2);
        PrepareTemplateStrict_1(baseName, ((Some_1<string>(name_2))as FSharpOption<string>), m[1], ((Some_1<((a:string) => void)>(prepareTemplate))as FSharpOption<((a:string) => void)>));
      }
      else console.warn(instantiated.Contains(name_2)?"Encountered loop when instantiating "+name_2:"Local template does not exist: "+name_2);
    }
  }
  while(rawTpls.count>0)
    prepareTemplate(head_2<string>(((rawTpls.Keys)as IEnumerable<string>)));
}
function LoadedTemplates_1():Dictionary<string, Dictionary<string, Element>> {
  return _c_5.LoadedTemplates;
}
function LoadedTemplateFile_1(name:string):Dictionary<string, Element> {
  let o:Dictionary<string, Element>=null;
  const m:[boolean, Dictionary<string, Element>]=([LoadedTemplates_1().TryGetValue(name, {get:() => o, set:(v:Dictionary<string, Element>) => {
    o=v;
  }}), o]as [boolean, Dictionary<string, Element>]);
  if(m[0])return m[1];
  else {
    const d:Dictionary<string, Element>=new Dictionary<string, Element>("New");
    LoadedTemplates_1().set_Item(name, d);
    return d;
  }
}
function NamedTemplate_1(baseName:string, name:FSharpOption<string>, fillWith:IEnumerable<TemplateHole>):Doc {
  let o:Element=null;
  const m:[boolean, Element]=([LoadedTemplateFile_1(baseName).TryGetValue(name==null?"":((((name as any)).$0)as string), {get:() => o, set:(v:Element) => {
    o=v;
  }}), o]as [boolean, Element]);
  return m[0]?ChildrenTemplate_1((((m[1].cloneNode(true))as any)as Element), fillWith):(console.warn("Local template doesn't exist", (name as any)),Doc.Empty);
}
function FakeRootSingle_1(el:Element):Element {
  el.removeAttribute("ws-template");
  const m:string=el.getAttribute("ws-replace");
  if(!(m==null)){
    el.removeAttribute("ws-replace");
    const m_1:Node=el.parentNode;
    if(!Equals_1<Node>(m_1, null)){
      const n:Element=globalThis.document.createElement(el.tagName);
      n.setAttribute("ws-replace", m);
      m_1.replaceChild((n as Node), (el as Node));
    }
  }
  const fakeroot:Element=globalThis.document.createElement("div");
  fakeroot.appendChild((el as Node));
  return fakeroot;
}
function FakeRoot_1(parent:Element):Element {
  const fakeroot:Element=globalThis.document.createElement("div");
  while(parent.hasChildNodes())
    fakeroot.appendChild(parent.firstChild);
  return fakeroot;
}
function FakeRootFromHTMLTemplate_1(parent:HTMLTemplateElement):Element {
  const fakeroot:Element=globalThis.document.createElement("div");
  const content:any=parent.content;
  for(let i=0, _1=content.childNodes.length-1|0;i<=_1;i++)fakeroot.appendChild(content.childNodes[i].cloneNode(true));
  return fakeroot;
}
function PrepareTemplateStrict_1(baseName:string, name:FSharpOption<string>, fakeroot:Element, prepareLocalTemplate:FSharpOption<((a:string) => void)>):void {
  const processedHTML5Templates:HashSet<Node>=new HashSet<Node>("New");
  function recF(recI, _1){
    while(true)
      switch(recI){
        case 0:
          if(_1!==null){
            const next:Node=_1.nextSibling;
            if(Equals_1<number>(_1.nodeType, Node.TEXT_NODE))convertTextNode_1(_1);
            else Equals_1<number>(_1.nodeType, Node.ELEMENT_NODE)?convertElement(((_1 as any)as Element)):void 0;
            _1=next;
          }
          else return;
          break;
        case 1:
          const name_2:string=string_1(_1.nodeName, ((Some_1<number>(3))as FSharpOption<number>), null).toLowerCase();
          const m:number=name_2.indexOf(".");
          const p:[string, string]=m===-1?([baseName, name_2]as [string, string]):([string_1(name_2, null, ((Some_1<number>(m-1|0))as FSharpOption<number>)), string_1(name_2, ((Some_1<number>(m+1|0))as FSharpOption<number>), null)]as [string, string]);
          const instName:string=p[1];
          const instBaseName:string=p[0];
          if(instBaseName!=""&&!LoadedTemplates_1().ContainsKey(instBaseName))return failNotLoaded_1(instName);
          else {
            if(instBaseName==""&&prepareLocalTemplate!=null)(((((prepareLocalTemplate as any)).$0)as ((a:string) => void)))(instName);
            const d:Dictionary<string, Element>=LoadedTemplates_1().Item(instBaseName);
            if(!d.ContainsKey(instName))return failNotLoaded_1(instName);
            else {
              const t:Element=d.Item(instName);
              const instance=t.cloneNode(true);
              const usedHoles:HashSet<string>=new HashSet<string>("New");
              const mappings:Dictionary<string, string>=new Dictionary<string, string>("New");
              const attrs:NamedNodeMap=_1.attributes;
              for(let i=0, _2=attrs.length-1|0;i<=_2;i++){
                const name_3:string=attrs.item(i).name.toLowerCase();
                const m_1:string=attrs.item(i).nodeValue;
                mappings.set_Item(name_3, m_1==""?name_3:m_1.toLowerCase());
                if(!usedHoles.SAdd(name_3))console.warn("Hole mapped twice", (name_3 as any));
              }
              for(let i_1=0, _3=_1.childNodes.length-1|0;i_1<=_3;i_1++){
                const n:Node=_1.childNodes[i_1];
                if(Equals_1<number>(n.nodeType, Node.ELEMENT_NODE))if(!usedHoles.SAdd((((n as any)as Element)).nodeName.toLowerCase()))console.warn("Hole filled twice", (instName as any));
              }
              const singleTextFill:boolean=_1.childNodes.length===1&&Equals_1<number>(_1.firstChild.nodeType, Node.TEXT_NODE);
              if(singleTextFill){
                const x=fillTextHole_1(((instance as any)as Element), _1.firstChild.textContent, instName);
                const f=((usedHoles_1) =>(i_2:string) => usedHoles_1.SAdd(i_2))(usedHoles);
                ((((a) =>(o:FSharpOption<string>) => {
                  if(o!=null)a(((((o as any)).$0)as string));
                })((x_1:string) => {
                  f(x_1);
                }))(x));
              }
              removeHolesExcept_1(((instance as any)as Element), usedHoles);
              if(!singleTextFill){
                for(let i_2=0, _4=_1.childNodes.length-1|0;i_2<=_4;i_2++){
                  const n_1:Node=_1.childNodes[i_2];
                  if(Equals_1<number>(n_1.nodeType, Node.ELEMENT_NODE))if((((n_1 as any)as Element)).hasAttributes())fillInstanceAttrs_1(((instance as any)as Element), ((n_1 as any)as Element));
                  else fillDocHole(((instance as any)as Element), ((n_1 as any)as Element));
                }
              }
              mapHoles_1(((instance as any)as Element), mappings);
              fill_1(((instance as any)as Element), _1.parentNode, (_1 as Node));
              _1.parentNode.removeChild((_1 as Node));
              return;
            }
          }
          break;
      }
  }
  function fillDocHole(instance:Element, fillWith:Element):void {
    const name_2:string=fillWith.nodeName.toLowerCase();
    const fillHole=(p:Node, n:Node) => {
      if(name_2=="title"&&fillWith.hasChildNodes()){
        const parsed:Element=ParseHTMLIntoFakeRoot_1(fillWith.textContent);
        fillWith.removeChild(fillWith.firstChild);
        while(parsed.hasChildNodes())
          fillWith.appendChild(parsed.firstChild);
      }
      convertElement(fillWith);
      return fill_1(fillWith, p, n);
    };
    foreachNotPreserved_1(instance, "[ws-attr-holes]", (e:Element) => {
      const holeAttrs:string[]=SplitChars_1((((e.getAttribute("ws-attr-holes"))as any)as string), [" "], 1);
      for(let i=0, _1=holeAttrs.length-1|0;i<=_1;i++){
        const attrName:string=get_1<string>(holeAttrs, i);
        const this_1=new RegExp("\\${"+name_2+"}", "ig");
        const str=e.getAttribute(attrName);
        const newSubStr=fillWith.textContent;
        e.setAttribute(attrName, str.replace(this_1, newSubStr));
      }
    });
    const m:Element=instance.querySelector("[ws-hole="+name_2+"]");
    if(Equals_1<Element>(m, null)){
      const m_1:Element=instance.querySelector("[ws-replace="+name_2+"]");
      if(Equals_1<Element>(m_1, null)){
        const m_2:Element=instance.querySelector("slot[name="+name_2+"]");
        instance.tagName.toLowerCase()=="template"?(fillHole(m_2.parentNode, (m_2 as Node)),void m_2.parentNode.removeChild((m_2 as Node))):void 0;
        return;
      }
      else {
        fillHole(m_1.parentNode, (m_1 as Node)),void m_1.parentNode.removeChild((m_1 as Node));
        return;
      }
    }
    else {
      while(m.hasChildNodes())
        m.removeChild(m.lastChild);
      m.removeAttribute("ws-hole");
      fillHole((m as Node), null);
      return;
    }
  }
  function convertElement(el:Element){
    if(!el.hasAttribute("ws-preserve"))if(StartsWith_1((((el.nodeName.toLowerCase())as any)as string), "ws-"))convertInstantiation(el);
    else {
      convertAttrs_1(el);
      convertNodeAndSiblings(el.firstChild);
    }
  }
  function convertNodeAndSiblings(n:Node){
    return recF(0, n);
  }
  function convertInstantiation(el:Element){
    return recF(1, el);
  }
  function convertNestedTemplates(el:Element){
    while(true)
      {
        const m:Element=el.querySelector("[ws-template]");
        if(Equals_1<Element>(m, null)){
          const m_1:Element=el.querySelector("[ws-children-template]");
          if(Equals_1<Element>(m_1, null)){
            const idTemplates:NodeList=el.querySelectorAll("template[id]");
            for(let i=1, _1=idTemplates.length-1|0;i<=_1;i++){
              const n=idTemplates[i];
              if(!processedHTML5Templates.Contains((((n as any)as Element)as Node))){
                PrepareTemplateStrict_1(baseName, ((Some_1<string>((((n as any)as Element)).getAttribute("id")))as FSharpOption<string>), ((n as any)as Element), null);
                processedHTML5Templates.SAdd((((n as any)as Element)as Node));
              }
            }
            const nameTemplates:NodeList=el.querySelectorAll("template[name]");
            for(let i_1=1, _2=nameTemplates.length-1|0;i_1<=_2;i_1++){
              const n_1=nameTemplates[i_1];
              if(!processedHTML5Templates.Contains((((n_1 as any)as Element)as Node))){
                PrepareTemplateStrict_1(baseName, ((Some_1<string>((((n_1 as any)as Element)).getAttribute("name")))as FSharpOption<string>), ((n_1 as any)as Element), null);
                processedHTML5Templates.SAdd((((n_1 as any)as Element)as Node));
              }
            }
            return;
          }
          else {
            const name_2:string=m_1.getAttribute("ws-children-template");
            m_1.removeAttribute("ws-children-template");
            PrepareTemplateStrict_1(baseName, ((Some_1<string>(name_2))as FSharpOption<string>), m_1, null);
            el=el;
          }
        }
        else {
          const name_3:string=m.getAttribute("ws-template");
          (PrepareSingleTemplate_1(baseName, ((Some_1<string>(name_3))as FSharpOption<string>), m))(null);
          el=el;
        }
      }
  }
  const name_1:string=(name==null?"":((((name as any)).$0)as string)).toLowerCase();
  LoadedTemplateFile_1(baseName).set_Item(name_1, fakeroot);
  if(fakeroot.hasChildNodes()){
    convertNestedTemplates(fakeroot);
    convertNodeAndSiblings(fakeroot.firstChild);
  }
}
function ChildrenTemplate_1(el:Element, fillWith:IEnumerable<TemplateHole>):Doc {
  const p:[{Els:((Node | DocNode))[],Dirty:boolean,Holes:(DocElemNode)[],Attrs:([Element, Dyn])[],Render?:((a:Element) => void),El?:Element}, (() => Snap<void>)]=InlineTemplate_1(el, append_2<TemplateHole>(fillWith, ((GlobalHoles_1().Values)as IEnumerable<TemplateHole>)));
  const updates:(() => Snap<void>)=p[1];
  const docTreeNode:{Els:((Node | DocNode))[],Dirty:boolean,Holes:(DocElemNode)[],Attrs:([Element, Dyn])[],Render?:((a:Element) => void),El?:Element}=p[0];
  const m:((Node | DocNode))[]=docTreeNode.Els;
  return!Equals_1<((Node | DocNode))[]>(m, null)&&m.length===1&&(get_1<(Node | DocNode)>(m, 0)instanceof Node&&(Equals_1<number>(((((get_1<(Node | DocNode)>(m, 0))as any)as Node)).nodeType, Node.ELEMENT_NODE)&&(get_1<(Node | DocNode)>(m, 0),true)))?((Elt_1.TreeNode(docTreeNode, updates))as Doc):Doc.Mk(((TreeDoc_1(docTreeNode))as DocNode), updates);
}
function foreachNotPreserved_1(root:Element, selector:string, f:((a:Element) => void)):void {
  IterSelector_1(root, selector, (p:Element) => {
    if(p.closest("[ws-preserve]")==null)f(p);
  });
}
function PrepareSingleTemplate_1(baseName:string, name:FSharpOption<string>, el:Element):((a:FSharpOption<((a:string) => void)>) => void) {
  const root:Element=FakeRootSingle_1(el);
  return(p:FSharpOption<((a:string) => void)>) => {
    PrepareTemplateStrict_1(baseName, name, root, p);
  };
}
function InlineTemplate_1(el:Element, fillWith:IEnumerable<TemplateHole>):[{Els:((Node | DocNode))[],Dirty:boolean,Holes:(DocElemNode)[],Attrs:([Element, Dyn])[],Render?:((a:Element) => void),El?:Element}, (() => Snap<void>)] {
  let _1;
  const holes:(DocElemNode)[]=[];
  const updates:((() => Snap<void>))[]=[];
  const attrs:([Element, Dyn])[]=[];
  const afterRender:(((a:Element) => void))[]=[];
  const fw:Dictionary<string, TemplateHole>=new Dictionary<string, TemplateHole>("New");
  const e:IEnumerator_1<TemplateHole>=Get_2<TemplateHole>(((fillWith as any)as IEnumerable<TemplateHole>));
  try {
    while(e.MoveNext())
      {
        const x:TemplateHole=e.Current;
        fw.set_Item(x.Name, x);
      }
  }
  finally {
    if(typeof(e as any)=="object"&&isIDisposable_1((e as any)))(((e as any)as IDisposable)).Dispose();
  }
  let els:((Node | DocNode))[]=(((ChildrenArray_1(el))as any)as ((Node | DocNode))[]);
  const addAttr=(el_1:Element, attr_1:Attr_T) => {
    const attr_2:Dyn=Insert_1(el_1, attr_1);
    updates.push(Updates_2(attr_2));
    attrs.push(([el_1, attr_2]as [Element, Dyn]));
    const m:FSharpOption<((a:Element) => void)>=GetOptional(attr_2.OnAfterRender);
    if(m==null)return;
    else {
      const f=((m as any)).$0;
      afterRender.push((a?) => {
        ((f as ((a:Element) => void)))(el_1);
      });
      return;
    }
  };
  const tryGetAsDoc=(name:string) => {
    let o:TemplateHole=null;
    const m:[boolean, TemplateHole]=([fw.TryGetValue(name, {get:() => o, set:(v:TemplateHole) => {
      o=v;
    }}), o]as [boolean, TemplateHole]);
    if(m[0]){
      const th:TemplateHole=m[1];
      if(th instanceof Elt)return((Some_1<Doc>(((((((th as any)as Elt)).Value)as any)as Doc)))as FSharpOption<Doc>);
      else if(th instanceof Text_1)return((Some_1<Doc>(Doc.TextNode((((th as any)as Text_1)).Value)))as FSharpOption<Doc>);
      else {
        const o_1:FSharpOption<(() => Snap<string>)>=th.ForTextView();
        return o_1==null?null:((Some_1<Doc>(Doc.TextView(((((o_1 as any)).$0)as (() => Snap<string>)))))as FSharpOption<Doc>);
      }
    }
    else return null;
  };
  foreachNotPreserved_1(el, "[ws-hole]", (p:Element) => {
    const name:string=p.getAttribute("ws-hole");
    p.removeAttribute("ws-hole");
    while(p.hasChildNodes())
      p.removeChild(p.lastChild);
    const m:FSharpOption<Doc>=tryGetAsDoc(name);
    if(m!=null&&m.$==1){
      const doc=((m as any)).$0;
      LinkElement_1(p, ((doc as Doc)).docNode);
      holes.push(DocElemNode.New(Empty_3(p), ((doc as Doc)).docNode, null, p, Int_1(), null));
      updates.push(((doc as Doc)).updates);
    }
  });
  foreachNotPreserved_1(el, "[ws-replace]", (e_1:Element) => {
    const m:FSharpOption<Doc>=tryGetAsDoc(e_1.getAttribute("ws-replace"));
    if(m!=null&&m.$==1){
      const doc=((m as any)).$0;
      const p=e_1.parentNode;
      const after=globalThis.document.createTextNode("");
      (((p as any)as Element)).replaceChild((after as Node), (e_1 as Node));
      const before:Node=InsertBeforeDelim_1((after as Node), ((doc as Doc)).docNode);
      els=(((ChildrenArray_1(el))as any)as ((Node | DocNode))[]);
      const o:FSharpOption<number>=tryFindIndex_2<(Node | DocNode)>((y:(Node | DocNode)) => e_1===y, els);
      if(o==null){ }
      else set_1<(Node | DocNode)>(els, ((((o as any)).$0)as number), ((doc as Doc)).docNode);
      holes.push(DocElemNode.New(Empty_3(((p as any)as Element)), ((doc as Doc)).docNode, ((Some_1<[Node, Node]>(([before, (after as Node)]as [Node, Node])))as FSharpOption<[Node, Node]>), ((p as any)as Element), Int_1(), null));
      updates.push(((doc as Doc)).updates);
    }
  });
  let isDefaultSlotProcessed:boolean=false;
  foreachNotPreserved_1(el, "slot", (p:Element) => {
    const name:string=p.getAttribute("name");
    const name_1:string=name==""||name==null?"default":name.toLowerCase();
    if(!(isDefaultSlotProcessed&&name_1=="default"||!Equals_1<Element>(el.parentElement, null))){
      while(p.hasChildNodes())
        p.removeChild(p.lastChild);
      if(name_1=="default")isDefaultSlotProcessed=true;
      const m:FSharpOption<Doc>=tryGetAsDoc(name_1);
      if(m!=null&&m.$==1){
        const doc=((m as any)).$0;
        LinkElement_1(p, ((doc as Doc)).docNode);
        holes.push(DocElemNode.New(Empty_3(p), ((doc as Doc)).docNode, null, p, Int_1(), null));
        updates.push(((doc as Doc)).updates);
      }
    }
  });
  foreachNotPreserved_1(el, "[ws-attr]", (e_1:Element) => {
    const name:string=e_1.getAttribute("ws-attr");
    e_1.removeAttribute("ws-attr");
    let o:TemplateHole=null;
    const m:[boolean, TemplateHole]=([fw.TryGetValue(name, {get:() => o, set:(v:TemplateHole) => {
      o=v;
    }}), o]as [boolean, TemplateHole]);
    if(m[0]){
      const th:TemplateHole=m[1];
      if(th instanceof Attribute)addAttr(e_1, (((th as any)as Attribute)).Value);
      else console.warn("Attribute hole filled with non-attribute data", (name as any));
    }
  });
  foreachNotPreserved_1(el, "[ws-on]", (e_1:Element) => {
    addAttr(e_1, Attr_1.Concat(((choose_1<string, Attr_T>((x_1:string) => {
      const a:string[]=SplitChars_1(((x_1 as any)as string), [":"], 1);
      let o:TemplateHole=null;
      const m:[boolean, TemplateHole]=([fw.TryGetValue(get_1<string>(a, 1), {get:() => o, set:(v:TemplateHole) => {
        o=v;
      }}), o]as [boolean, TemplateHole]);
      if(m[0]){
        const th:TemplateHole=m[1];
        return th instanceof Event_1?((Some_1<Attr_T>(Handler_1<Event>(get_1<string>(a, 0), (((th as any)as Event_1)).Value)))as FSharpOption<Attr_T>):th instanceof EventQ?((Some_1<Attr_T>(Attr_1.HandlerImpl<Event>(get_1<string>(a, 0), (((((th as any)as EventQ)).Value)as any))))as FSharpOption<Attr_T>):(console.warn("Event hole on"+get_1<string>(a, 0)+" filled with non-event data", ((get_1<string>(a, 1))as any)),null);
      }
      else return null;
    }, SplitChars_1((((e_1.getAttribute("ws-on"))as any)as string), [" "], 1)))as IEnumerable<Attr_T>)));
    e_1.removeAttribute("ws-on");
  });
  foreachNotPreserved_1(el, "[ws-onafterrender]", (e_1:Element) => {
    const name:string=e_1.getAttribute("ws-onafterrender");
    let o:TemplateHole=null;
    const m:[boolean, TemplateHole]=([fw.TryGetValue(name, {get:() => o, set:(v:TemplateHole) => {
      o=v;
    }}), o]as [boolean, TemplateHole]);
    if(m[0]){
      const th:TemplateHole=m[1];
      if(th instanceof AfterRender_1){
        e_1.removeAttribute("ws-onafterrender");
        addAttr(e_1, OnAfterRender_1((((th as any)as AfterRender_1)).Value));
      }
      else if(th instanceof AfterRenderQ){
        e_1.removeAttribute("ws-onafterrender");
        addAttr(e_1, OnAfterRender_1(((((((th as any)as AfterRenderQ)).Value)as any)as ((a:Element) => void))));
      }
      else console.warn("onafterrender hole filled with non-onafterrender data", (name as any));
    }
  });
  foreachNotPreserved_1(el, "[ws-var]", (e_1:Element) => {
    const name:string=e_1.getAttribute("ws-var");
    e_1.removeAttribute("ws-var");
    let o:TemplateHole=null;
    const m:[boolean, TemplateHole]=([fw.TryGetValue(name, {get:() => o, set:(v:TemplateHole) => {
      o=v;
    }}), o]as [boolean, TemplateHole]);
    if(m[0])m[1].AddAttribute((_4:Element) =>(_5:Attr_T) => addAttr(_4, _5), e_1);
  });
  const wsdomHandling=() => {
    foreachNotPreservedwsDOM_1("[ws-dom]", (e_1:Element) => {
      let toWatch:Element, r:MutationObserverInit;
      let o:TemplateHole=null;
      const m:[boolean, TemplateHole]=([fw.TryGetValue(e_1.getAttribute("ws-dom").toLowerCase(), {get:() => o, set:(v:TemplateHole) => {
        o=v;
      }}), o]as [boolean, TemplateHole]);
      if(m[0]){
        const th:TemplateHole=m[1];
        if(th instanceof VarDomElement){
          const var_1:Var<FSharpOption<Element>>=(((th as any)as VarDomElement)).Value;
          e_1.removeAttribute("ws-dom");
          toWatch=e_1;
          const mo:MutationObserver=new MutationObserver((_4, mo_1:MutationObserver) => {
            iter_3<MutationRecord>((mr:MutationRecord) => {
              mr.removedNodes.forEach(CreateFuncWithArgs((_5) => _5[0]===toWatch&&mr.addedNodes.length!==1?(var_1.SetFinal(null),mo_1.disconnect()):void 0), null);
            }, _4);
          });
          if(e_1.parentElement!==null)mo.observe(((e_1.parentElement)as Node), (r={},r.childList=true,r));
          var_1.Set(((Some_1<Element>(e_1))as FSharpOption<Element>));
          Sink_1<FSharpOption<Element>>((nel:FSharpOption<Element>) => {
            if(nel!=null&&nel.$==1){
              const nel_1=((nel as any)).$0;
              if(!(toWatch===(nel_1 as Element))){
                toWatch.replaceWith(((nel_1 as Element)as Node));
                toWatch=(nel_1 as Element);
              }
            }
            else {
              toWatch.remove();
              mo.disconnect();
            }
          }, var_1.View);
        }
      }
    });
  };
  foreachNotPreserved_1(el, "[ws-attr-holes]", (e_1:Element) => {
    const re:RegExp=new RegExp(TextHoleRE_1(), "g");
    const holeAttrs:string[]=SplitChars_1((((e_1.getAttribute("ws-attr-holes"))as any)as string), [" "], 1);
    e_1.removeAttribute("ws-attr-holes");
    for(let i=0, _5=holeAttrs.length-1|0;i<=_5;i++){
      let _4;
      const attrName:string=get_1<string>(holeAttrs, i);
      const s:string=e_1.getAttribute(attrName);
      let m:string[]=null;
      let lastIndex:number=0;
      const res:([string, string])[]=[];
      while(m=re.exec(s),m!==null)
        {
          const textBefore:string=string_1(s, ((Some_1<number>(lastIndex))as FSharpOption<number>), ((Some_1<number>((re.lastIndex-get_1<string>(m, 0).length|0)-1|0))as FSharpOption<number>));
          lastIndex=re.lastIndex;
          res.push(([textBefore, get_1<string>(m, 1)]as [string, string]));
        }
      const finalText:string=string_1(s, ((Some_1<number>(lastIndex))as FSharpOption<number>), null);
      re.lastIndex=0;
      const value:[string, FSharpList<(() => Snap<string>)>]=foldBack_1<[string, string], [string, FSharpList<(() => Snap<string>)>]>((_6, _7) =>(((t:[string, string]) => {
        const textBefore_1:string=t[0];
        const holeName:string=t[1];
        return(t_1:[string, FSharpList<(() => Snap<string>)>]) => {
          const textAfter:string=t_1[0];
          const views:FSharpList<(() => Snap<string>)>=t_1[1];
          let o:TemplateHole=null;
          const m_1:[boolean, TemplateHole]=([fw.TryGetValue(holeName, {get:() => o, set:(v:TemplateHole) => {
            o=v;
          }}), o]as [boolean, TemplateHole]);
          const holeContent:FSharpChoice<string, (() => Snap<string>)>=m_1[0]?m_1[1].AsChoiceView:((Choice1Of2_1<string, (() => Snap<string>)>(""))as FSharpChoice<string, (() => Snap<string>)>);
          return holeContent.$==1?([textBefore_1, ((FSharpList_1.Cons<(() => Snap<string>)>(textAfter==""?((((holeContent as any)).$0)as (() => Snap<string>)):Map_5<string, string>((s_5:string) => s_5+textAfter, ((((holeContent as any)).$0)as (() => Snap<string>))), views))as FSharpList<(() => Snap<string>)>)]as [string, FSharpList<(() => Snap<string>)>]):([textBefore_1+((((holeContent as any)).$0)as string)+textAfter, views]as [string, FSharpList<(() => Snap<string>)>]);
        };
      })(_6))(_7), res, ([finalText, FSharpList_1.Empty]as [string, FSharpList<(() => Snap<string>)>]));
      if(value[1].$==1){
        if(((((((value[1])as any)).$1)as FSharpList<(() => Snap<string>)>)).$==1){
          if(((((((((((value[1])as any)).$1)as FSharpList<(() => Snap<string>)>)as any)).$1)as FSharpList<(() => Snap<string>)>)).$==1){
            if(((((((((((((((value[1])as any)).$1)as FSharpList<(() => Snap<string>)>)as any)).$1)as FSharpList<(() => Snap<string>)>)as any)).$1)as FSharpList<(() => Snap<string>)>)).$==0){
              const s_1:string=value[0];
              _4=Dynamic_3(attrName, Map3_2<string, string, string, string>((_6, _7, _8) => s_1+_6+_7+_8, (((((value[1])as any)).$0)as (() => Snap<string>)), (((((((((value[1])as any)).$1)as FSharpList<(() => Snap<string>)>)as any)).$0)as (() => Snap<string>)), (((((((((((((value[1])as any)).$1)as FSharpList<(() => Snap<string>)>)as any)).$1)as FSharpList<(() => Snap<string>)>)as any)).$0)as (() => Snap<string>))));
            }
            else {
              const s_2:string=value[0];
              _4=Dynamic_3(attrName, Map_5<IEnumerable<string>, string>((vs:IEnumerable<string>) => s_2+concat_1("", vs), Sequence_2<string>(((value[1])as IEnumerable<(() => Snap<string>)>))));
            }
          }
          else {
            const s_3:string=value[0];
            _4=Dynamic_3(attrName, Map2_2<string, string, string>((_6, _7) => s_3+_6+_7, (((((value[1])as any)).$0)as (() => Snap<string>)), (((((((((value[1])as any)).$1)as FSharpList<(() => Snap<string>)>)as any)).$0)as (() => Snap<string>))));
          }
        }
        else if(value[0]=="")_4=Dynamic_3(attrName, (((((value[1])as any)).$0)as (() => Snap<string>)));
        else {
          const s_4:string=value[0];
          _4=Dynamic_3(attrName, Map_5<string, string>((v:string) => s_4+v, (((((value[1])as any)).$0)as (() => Snap<string>))));
        }
      }
      else _4=Attr_1.Create(attrName, value[0]);
      addAttr(e_1, _4);
    }
  });
  const R:FSharpOption<((a:Element) => void)>=afterRender.length==0?((Some_1<((a:Element) => void)>((el_1?) => {
    wsdomHandling();
  }))as FSharpOption<((a:Element) => void)>):((Some_1<((a:Element) => void)>((el_1:Element) => {
    wsdomHandling();
    iter_3<((a:Element) => void)>((f:((a:Element) => void)) => {
      f(el_1);
    }, afterRender);
  }))as FSharpOption<((a:Element) => void)>);
  const _2=els;
  const _3=!Equals_1<((Node | DocNode))[]>(els, null)&&els.length===1&&(get_1<(Node | DocNode)>(els, 0)instanceof Node&&((((get_1<(Node | DocNode)>(els, 0))as any)as Node)instanceof Element&&(_1=(((((get_1<(Node | DocNode)>(els, 0))as any)as Node)as any)as Element),true)))?((Some_1<Element>(_1))as FSharpOption<Element>):null;
  return([DeleteEmptyFields(({
    Els:_2, 
    Dirty:true, 
    Holes:holes, 
    Attrs:attrs, 
    Render:R?((R as any)).$0:void 0, 
    El:_3?((_3 as any)).$0:void 0
  }as {Els:((Node | DocNode))[],Dirty:boolean,Holes:(DocElemNode)[],Attrs:([Element, Dyn])[],Render?:((a:Element) => void),El?:Element}), ["Render", "El"]), TreeReduce_1<(() => Snap<void>)>(Const_3<void>(void 0), Map2Unit_2, updates)]as [{Els:((Node | DocNode))[],Dirty:boolean,Holes:(DocElemNode)[],Attrs:([Element, Dyn])[],Render?:((a:Element) => void),El?:Element}, (() => Snap<void>)]);
}
function GlobalHoles_1():Dictionary<string, TemplateHole> {
  return _c_5.GlobalHoles;
}
function TextHoleRE_1():string {
  return _c_5.TextHoleRE;
}
function foreachNotPreservedwsDOM_1(selector:string, f:((a:Element) => void)):void {
  IterSelectorDoc_1(selector, (p:Element) => {
    if(p.closest("[ws-preserve]")==null)f(p);
  });
}
class Doc extends Object_1 {
  docNode:DocNode;
  updates:(() => Snap<void>);
  static RunById(id:string, tr:Doc):void {
    const m:Element=globalThis.document.getElementById(id);
    if(Equals_1<Element>(m, null))FailWith_1<void>("invalid id: "+id);
    else Doc.Run(m, tr);
  }
  static Run(parent:Element, doc:Doc):void {
    LinkElement_1(parent, doc.docNode);
    Doc.RunInPlace(false, parent, doc);
  }
  static Element(name:string, attr_1:IEnumerable<Attr_T>, children:IEnumerable<Doc>):Elt_1 {
    const a:Attr_T=Attr_1.Concat(attr_1);
    const c:Doc=Doc.Concat(children);
    return Elt_1.New_1(globalThis.document.createElement(name), a, c);
  }
  static TextView(txt:(() => Snap<string>)):Doc {
    const node:{Text:Text,Dirty:boolean,Value:string}=CreateTextNode_1();
    return Doc.Mk(((TextDoc_1(node))as DocNode), Map_5<string, void>((t:string) => {
      UpdateTextNode_1(node, t);
    }, txt));
  }
  static Concat(xs:IEnumerable<Doc>):Doc {
    const x=ofSeqNonCopying_1<Doc>(xs);
    return TreeReduce_1<Doc>(Doc.Empty, Doc.Append, x);
  }
  static Input(attr_1:IEnumerable<Attr_T>, var_1:Var<string>):Elt_1 {
    return Doc.InputInternal<IEnumerable<Attr_T>>("input", (a?) => append_2<Attr_T>(attr_1, ([Value_1(var_1)]as IEnumerable<Attr_T>)));
  }
  static TextNode(v:string):Doc {
    return Doc.Mk(((TextNodeDoc_1(globalThis.document.createTextNode(v)))as DocNode), Const_3<void>(void 0));
  }
  static CheckBox(attrs:IEnumerable<Attr_T>, chk:Var<boolean>):Elt_1 {
    return Doc.InputInternal<IEnumerable<Attr_T>>("input", (a?) => append_2<Attr_T>(attrs, [Attr_1.Create("type", "checkbox"), Checked_1(chk)]));
  }
  static ColorInput(attr_1:IEnumerable<Attr_T>, var_1:Var<string>):Elt_1 {
    return Doc.InputInternal<IEnumerable<Attr_T>>("input", (el?) => append_2<Attr_T>(attr_1, ([Value_1(var_1), Attr_1.Create("type", "color")]as IEnumerable<Attr_T>)));
  }
  static PasswordBox(attr_1:IEnumerable<Attr_T>, var_1:Var<string>):Elt_1 {
    return Doc.InputInternal<IEnumerable<Attr_T>>("input", (a?) => append_2<Attr_T>(attr_1, ([Value_1(var_1), Attr_1.Create("type", "password")]as IEnumerable<Attr_T>)));
  }
  static DateInput(attr_1:IEnumerable<Attr_T>, var_1:Var<string>):Elt_1 {
    return Doc.InputInternal<IEnumerable<Attr_T>>("input", (el?) => append_2<Attr_T>(attr_1, ([Value_1(var_1), Attr_1.Create("type", "date")]as IEnumerable<Attr_T>)));
  }
  static RangeInput(attr_1:IEnumerable<Attr_T>, var_1:Var<number>):Elt_1 {
    return Doc.InputInternal<IEnumerable<Attr_T>>("input", (el?) => append_2<Attr_T>(attr_1, ([IntValueUnchecked_1(var_1), Attr_1.Create("type", "range")]as IEnumerable<Attr_T>)));
  }
  static Select<T0>(attrs:IEnumerable<Attr_T>, show:((a:T0) => string), options:FSharpList<T0>, current:Var<T0>):Elt_1 {
    return Doc.SelectImpl<T0, Doc>(attrs, show, (rOptions:[FSharpList<T0>]) => {
      rOptions[0]=options;
      return Doc.Concat(((mapi_1<T0, Doc>((_1, _2) =>((Doc.Element("option", ((ofArray_1([Attr_1.Create("value", String(_1))]))as IEnumerable<Attr_T>), ((ofArray_1([Doc.TextNode(show(_2))]))as IEnumerable<Doc>)))as Doc), options))as IEnumerable<Doc>));
    }, current);
  }
  static FileInput(attr_1:IEnumerable<Attr_T>, var_1:Var<(any)[]>):Elt_1 {
    return Doc.InputInternal<IEnumerable<Attr_T>>("input", (el?) => append_2<Attr_T>(attr_1, ([FileValue_1(var_1), Attr_1.Create("type", "file")]as IEnumerable<Attr_T>)));
  }
  static RunInPlace(childrenOnly:boolean, parent:Element, doc:Doc):void {
    const st:RunState=CreateRunState_1(parent, doc.docNode);
    Sink_1<void>(get_UseAnimations_1()||BatchUpdatesEnabled_1()?StartProcessor_1(PerformAnimatedUpdate_1(childrenOnly, st, doc.docNode)):() => {
      PerformSyncUpdate_1(childrenOnly, st, doc.docNode);
    }, doc.updates);
  }
  static Mk(node:DocNode, updates:(() => Snap<void>)):Doc {
    return new Doc(node, updates);
  }
  static BindView<T0>(f:((a:T0) => Doc), view:(() => Snap<T0>)):Doc {
    return Doc.EmbedView(Map_5<T0, Doc>(f, view));
  }
  static InputArea(attr_1:IEnumerable<Attr_T>, var_1:Var<string>):Elt_1 {
    return Doc.InputInternal<IEnumerable<Attr_T>>("textarea", (a?) => append_2<Attr_T>(attr_1, ([Value_1(var_1)]as IEnumerable<Attr_T>)));
  }
  static IntInput(attr_1:IEnumerable<Attr_T>, var_1:Var<CheckedInput<number>>):Elt_1 {
    return Doc.InputInternal<IEnumerable<Attr_T>>("input", (el?) => append_2<Attr_T>(attr_1, ([IntValue_1(var_1), Attr_1.Create("type", "number")]as IEnumerable<Attr_T>)));
  }
  static CheckBoxGroup<T0>(attrs:IEnumerable<Attr_T>, item:T0, chk:Var<FSharpList<T0>>):Elt_1 {
    const p=(y:T0) => Equals_1<T0>(item, y);
    return Doc.CheckBox(attrs, _c_3.Lens<FSharpList<T0>, boolean>(chk, (l:FSharpList<T0>) => exists_3<T0>(p, l), (_1, _2) => _2?exists_3<T0>((y:T0) => Equals_1<T0>(item, y), _1)?_1:((FSharpList_1.Cons<T0>(item, _1))as FSharpList<T0>):filter_4<T0>((y:T0) =>!Equals_1<T0>(item, y), _1)));
  }
  static Append(a:Doc, b:Doc):Doc {
    return Doc.Mk(((AppendDoc_1(a.docNode, b.docNode))as DocNode), Map2Unit_2(a.updates, b.updates));
  }
  static get Empty():Doc {
    return Doc.Mk(null, Const_3<void>(void 0));
  }
  static Radio<T0>(attrs:IEnumerable<Attr_T>, value:T0, var_1:Var<T0>):Elt_1 {
    const el:Element=globalThis.document.createElement("input");
    el.addEventListener("click", (x?) => var_1.Set(value), false);
    const valAttr:Attr_T=DynamicProp_1<boolean>("checked", Map_5<T0, boolean>((x:T0) => Equals_1<T0>(x, value), var_1.View));
    const _____=Attr_1.Create;
    return Elt_1.New_1(el, Attr_1.Concat(((append_3<Attr_T>(ofArray_1([_____("type", "radio"), _____("name", var_1.Id), valAttr]), ofSeq_2<Attr_T>(attrs)))as IEnumerable<Attr_T>)), Doc.Empty);
  }
  static SelectMultiple<T0>(attrs:IEnumerable<Attr_T>, show:((a:T0) => string), options:FSharpList<T0>, current:Var<FSharpList<T0>>):Elt_1 {
    return Doc.SelectMultipleImpl<T0, Doc>(attrs, (rOptions:[FSharpList<T0>]) => {
      rOptions[0]=options;
      return Doc.Concat(((mapi_1<T0, Doc>((_1, _2) =>((Doc.Element("option", ((ofArray_1([Attr_1.Create("value", String(_1))]))as IEnumerable<Attr_T>), ((ofArray_1([Doc.TextNode(show(_2))]))as IEnumerable<Doc>)))as Doc), options))as IEnumerable<Doc>));
    }, current);
  }
  static EmbedView(view:(() => Snap<Doc>)):Doc {
    const node:{Current:DocNode,Dirty:boolean}=CreateEmbedNode_1();
    return Doc.Mk(((EmbedDoc_1(node))as DocNode), Map_5<void, void>(() => { }, Bind_3<Doc, void>((doc:Doc) => {
      UpdateEmbedNode_1(node, doc.docNode);
      return doc.updates;
    }, view)));
  }
  static Convert<T0, T1 extends IEnumerable<any>>(render:((a:T0) => Doc), view:(() => Snap<T1>)):Doc {
    return Doc.Flatten(MapSeqCached_1<T0, Doc, T1>(render, view));
  }
  static Button(caption:string, attrs:IEnumerable<Attr_T>, action:((a?:void) => void)):Elt_1 {
    const attrs_1:Attr_T=Attr_1.Concat(attrs);
    return Elt_1.New_1(Doc.Clickable("button", action), attrs_1, Doc.TextNode(caption));
  }
  static InputInternal<T0 extends IEnumerable<Attr_T>>(elemTy:string, attr_1:((a:Element) => T0)):Elt_1 {
    const el:Element=globalThis.document.createElement(elemTy);
    return Elt_1.New_1(el, Attr_1.Concat(((attr_1(el))as IEnumerable<Attr_T>)), Doc.Empty);
  }
  static ConvertBy<T0, T1, T2 extends IEnumerable<any>>(key:((a:T0) => T1), render:((a:T0) => Doc), view:(() => Snap<T2>)):Doc {
    return Doc.Flatten(MapSeqCachedBy_1<T0, Doc, T1, T2>(key, render, view));
  }
  static SelectImpl<T0, T1 extends Doc>(attrs:IEnumerable<Attr_T>, show:((a:T0) => string), optionElements:((a:[FSharpList<T0>]) => T1), current:Var<T0>):Elt_1 {
    const options=[FSharpList_1.Empty];
    const setSelectedItem=(el_1:Element, item:T0) => {
      ((el_1 as any)).selectedIndex=((findIndex_1<T0>((y:T0) => Equals_1<T0>(item, y), ((((options as [FSharpList<T0>]))[0])as IEnumerable<T0>)))as any);
    };
    const el:Element=globalThis.document.createElement("select");
    const selectedItemAttr:Attr_T=DynamicCustom_1<T0>((_1:Element) =>(_2:T0) => setSelectedItem(_1, _2), current.View);
    el.addEventListener("change", (o?) => current.UpdateMaybe((x:T0) => {
      const i:number=((el as any)).selectedIndex;
      const y:T0=((options as [FSharpList<T0>]))[0].get_Item(i);
      return Equals_1<T0>(x, y)?null:((Some_1<T0>(y))as FSharpOption<T0>);
    }), false);
    return Elt_1.New_1(el, (((AppendTree_1((((OnAfterRender_1((el_1:Element) => {
      setSelectedItem(el_1, current.Get());
    }))as any)as Attr_T), (((((AppendTree_1(((selectedItemAttr as any)as Attr_T), (((Attr_1.Concat(attrs))as any)as Attr_T)))as any)as Attr_T)as any)as Attr_T)))as any)as Attr_T), ((optionElements((options as [FSharpList<T0>])))as Doc));
  }
  static RunBefore(rdelim:Node, doc:Doc):void {
    const ldelim:Text=globalThis.document.createTextNode("");
    rdelim.parentNode.insertBefore((ldelim as Node), rdelim);
    Doc.RunBetween((ldelim as Node), rdelim, doc);
  }
  static SelectMultipleImpl<T0, T1 extends Doc>(attrs:IEnumerable<Attr_T>, optionElements:((a:[FSharpList<T0>]) => T1), current:Var<FSharpList<T0>>):Elt_1 {
    const options=[FSharpList_1.Empty];
    const setSelectedItem=(el_1:Element, item:FSharpList<T0>) => {
      const options_=((((el_1 as any)as HTMLSelectElement)as any)).options;
      for(let i=0, _1=(((options_ as any)as HTMLCollection)).length-1|0;i<=_1;i++){
        const option=(((options_ as any)as HTMLCollection)).item(i);
        (((option as any)as HTMLOptionElement)).selected=contains_1<T0>(((options as [FSharpList<T0>]))[0].get_Item((((option as any)as HTMLOptionElement)).index), item);
      }
    };
    const el:Element=globalThis.document.createElement("select");
    const selectedItemAttr:Attr_T=DynamicCustom_1<FSharpList<T0>>((_1:Element) =>(_2:FSharpList<T0>) => setSelectedItem(_1, _2), current.View);
    el.addEventListener("change", (o?) => current.UpdateMaybe((x:FSharpList<T0>) => {
      const selectedOptions=((((el as any)as HTMLSelectElement)as any)).selectedOptions;
      const l=FSharpList_1.Cons<T0>(void 0, void 0);
      let last=(l as FSharpList<T0>);
      for(const i of Iter_2(range_1<number>(0, (((selectedOptions as any)as HTMLCollection)).length-1|0))){
        const option:HTMLOptionElement=((((((selectedOptions as any)as HTMLCollection)).item(i))as any)as HTMLOptionElement);
        const c=((FSharpList_1.Cons<T0>(((options as [FSharpList<T0>]))[0].get_Item(option.index), void 0))as FSharpList<T0>);
        last.$1=c;
        last=c;
      }
      last.$1=FSharpList_1.Empty;
      const y:FSharpList<T0>=((l as FSharpList<T0>)).$1;
      return Equals_1<FSharpList<T0>>(x, y)?null:((Some_1<FSharpList<T0>>(y))as FSharpOption<FSharpList<T0>>);
    }), false);
    return Elt_1.New_1(el, (((AppendTree_1((((Attr_1.Create("multiple", ""))as any)as Attr_T), (((((AppendTree_1((((OnAfterRender_1((el_1:Element) => {
      setSelectedItem(el_1, current.Get());
    }))as any)as Attr_T), (((((AppendTree_1(((selectedItemAttr as any)as Attr_T), (((Attr_1.Concat(attrs))as any)as Attr_T)))as any)as Attr_T)as any)as Attr_T)))as any)as Attr_T)as any)as Attr_T)))as any)as Attr_T), ((optionElements((options as [FSharpList<T0>])))as Doc));
  }
  static Flatten<T0 extends IEnumerable<Doc>>(view:(() => Snap<T0>)):Doc {
    return Doc.EmbedView(Map_5<T0, Doc>((x:T0) => Doc.Concat((x as IEnumerable<Doc>)), view));
  }
  static Clickable(elem:string, action:((a?:void) => void)):Element {
    const el:Element=globalThis.document.createElement(elem);
    el.addEventListener("click", (ev:Event) => {
      ev.preventDefault();
      return action();
    }, false);
    return el;
  }
  static RunBetween(ldelim:Node, rdelim:Node, doc:Doc):void {
    LinkPrevElement_1(rdelim, doc.docNode);
    const st:RunState=CreateDelimitedRunState_1(ldelim, rdelim, doc.docNode);
    Sink_1<void>(get_UseAnimations_1()||BatchUpdatesEnabled_1()?StartProcessor_1(PerformAnimatedUpdate_1(false, st, doc.docNode)):() => {
      PerformSyncUpdate_1(false, st, doc.docNode);
    }, doc.updates);
  }
  ReplaceInDom(elt:Node):void {
    const rdelim:Text=globalThis.document.createTextNode("");
    elt.parentNode.replaceChild((rdelim as Node), elt);
    Doc.RunBefore((rdelim as Node), this);
  }
  constructor(docNode:DocNode, updates:(() => Snap<void>)){
    super();
    this.docNode=docNode;
    this.updates=updates;
  }
}
function NewFromSeq_1<T0>(fields:IEnumerable<[string, any]>):T0 {
  const r:any={};
  const e:IEnumerator_1<[string, any]>=Get_2<[string, any]>(((fields as any)as IEnumerable<[string, any]>));
  try {
    while(e.MoveNext())
      {
        const f:[string, any]=e.Current;
        r[f[0]]=f[1];
      }
  }
  finally {
    if(typeof(e as any)=="object"&&isIDisposable_1((e as any)))(((e as any)as IDisposable)).Dispose();
  }
  return((r as any)as T0);
}
interface A1 {
  $:1;
  $0:IAttrNode;
}
interface A2 {
  $:2;
  $0:Attr_T;
  $1:Attr_T;
}
interface A3 {
  $:3;
  $0:((a:Element) => void);
}
interface A4 {
  $:4;
  $0:((a:Element) => void);
}
type Attr_T = (Attr_1 & (null | A1 | A2 | A3 | A4))
class Attr_1 {
  static Create(name:string, value:string):Attr_T {
    return((((Attr_1.A3((el:Element) => {
      el.setAttribute(name, value);
    }))as Attr_T)as any)as Attr_T);
  }
  static Concat(xs:IEnumerable<Attr_T>):Attr_T {
    const x=ofSeqNonCopying_1<Attr_T>(xs);
    return TreeReduce_1<Attr_T>((((EmptyAttr_1())as any)as Attr_T), (_1, _2) =>(((AppendTree_1(((_1 as any)as Attr_T), ((_2 as any)as Attr_T)))as any)as Attr_T), x);
  }
  static A3(init_8:((a:Element) => void)):Attr_T {
    return Create_6(Attr_1, {$:3, $0:init_8});
  }
  static A1(Item:IAttrNode):Attr_T {
    return Create_6(Attr_1, {$:1, $0:Item});
  }
  static A4(onAfterRender:((a:Element) => void)):Attr_T {
    return Create_6(Attr_1, {$:4, $0:onAfterRender});
  }
  static HandlerImpl<T0 extends Event>(event:string, q):Attr_T {
    return((((Attr_1.A3((el:Element) => {
      el.addEventListener(event, (o:Event) =>((((q as any)as ((a:Element) => ((a:Event) => void))))(el))(o), false);
    }))as Attr_T)as any)as Attr_T);
  }
  static A2(Item1:Attr_T, Item2:Attr_T):Attr_T {
    return Create_6(Attr_1, {
      $:2, 
      $0:Item1, 
      $1:Item2
    });
  }
  $:number;
  $0;
  $1;
}
let _c_1=Lazy((_i) => {
  class $StartupCode_Main_1 {
    static {
      _c_1=((_i(this))as any);
    }
    static themeLabel:(() => Snap<string>);
    static theme:Var<string>;
    static themeStorageKey:string;
    static LensAndSubmitterTest:{name:string,run:((a?:void) => void)};
    static DocTest:{name:string,run:((a?:void) => void)};
    static AttrTest:{name:string,run:((a?:void) => void)};
    static InputTest:{name:string,run:((a?:void) => void)};
    static EltTest:{name:string,run:((a?:void) => void)};
    static SerializerTest:{name:string,run:((a?:void) => void)};
    static ListModelTest:{name:string,run:((a?:void) => void)};
    static ViewTest:{name:string,run:((a?:void) => void)};
    static VarTest:{name:string,run:((a?:void) => void)};
    static {
      let m:number=0;
      const v:Var<T>=_c_3.Create_1<T>(New_14(0, 0, 0));
      function f(n:number){
        const w:T=v.Get();
        v.Set(New_14(w.i+1|0, n, n-w.n));
        requestAnimationFrame((x:number) => {
          m=m+1|0;
          f(x);
        });
      }
      const unchanging:Var<string>=_c_3.Create_1<string>("unchanging");
      requestAnimationFrame(f);
      const _1=Doc.Element("div", [Class_1("metrics")], [((Doc.Element("div", [Class_1("metric")], [((Doc.Element("span", [Class_1("metric-label")], [Doc.TextNode("Frame")]))as Doc), ((Doc.Element("span", [Class_1("metric-value")], [Doc.TextView(Map_5<T, string>((t:T) => String(t.i), v.View))]))as Doc)]))as Doc), ((Doc.Element("div", [Class_1("metric")], [((Doc.Element("span", [Class_1("metric-label")], [Doc.TextNode("Started")]))as Doc), ((Doc.Element("span", [Class_1("metric-value")], [Doc.TextView(Map_5<T, string>((t:T) => t.n.toFixed(1), v.View))]))as Doc)]))as Doc), ((Doc.Element("div", [Class_1("metric")], [((Doc.Element("span", [Class_1("metric-label")], [Doc.TextNode("Last frame")]))as Doc), ((Doc.Element("span", [Class_1("metric-value")], [Doc.TextView(Map_5<T, string>((t:T) => t.d.toFixed(1)+" ms", v.View))]))as Doc)]))as Doc), ((Doc.Element("div", [Style_1("display", "none")], [Doc.TextView(unchanging.View)]))as Doc)]);
      LoadLocalTemplates_1("");
      Doc.RunById("stresstest", (((_1 as Doc)as any)as Doc));
      const _2:TestCategoryBuilder=TestCategory_2("Var");
      const s={name:_2.name, run:() => {
        Test_1("Create").Run<[Var<number>, Var<string>]>(Runner_1.Yield<[Var<number>, Var<string>]>(([_c_3.Create_1<number>(1), _c_3.Create_1<string>("a")]as [Var<number>, Var<string>])).Expect((t?) => 0));
        Test_1("CreateWaiting").Run<[Var<string>, [number], (() => Snap<string>)]>(Runner_1.Yield<Var<string>>(_c_3.CreateWaiting<string>()).EqualMsg<string>((rv_3:Var<string>) => rv_3.Get(), (rv_3?) => null, "initial").For<[Var<string>, [number], (() => Snap<string>)]>((a:Var<string>) => {
          const count=[0];
          const m_1:(() => Snap<string>)=Map_5<string, string>((x:string) => {
            ((count as [number]))[0]=((count as [number]))[0]+1|0;
            return x==null?"wrong":x+"!";
          }, a.View);
          a.Set("hi");
          return Runner_1.Yield<[Var<string>, [number], (() => Snap<string>)]>(([a, (count as [number]), m_1]as [Var<string>, [number], (() => Snap<string>)]));
        }).EqualMsgAsync<string>((t:[Var<string>, [number], (() => Snap<string>)]) => GetAsync_1(t[2]), (t?) =>"hi!", "value set").EqualMsg<number>((t:[Var<string>, [number], (() => Snap<string>)]) => t[1][0], (t?) => 1, "function call count"));
        Test_1("Value").Run<Var<number>>(Runner_1.Yield<Var<number>>(_c_3.Create_1<number>(2)).EqualMsg<number>((rv_3:Var<number>) => rv_3.Get(), (rv_3?) => 2, "get Value").EqualMsg<number>((rv_3:Var<number>) => rv_3.Get(), (rv_3?) => 2, "Var.Get").For<Var<number>>((a:Var<number>) => {
          a.Set(42);
          return Runner_1.Yield<Var<number>>(a);
        }).EqualMsg<number>((rv_3:Var<number>) => rv_3.Get(), (rv_3?) => 42, "set Value").For<Var<number>>((a:Var<number>) => {
          _c_3.Set<number>(a, 35);
          return Runner_1.Yield<Var<number>>(a);
        }).EqualMsg<number>((rv_3:Var<number>) => rv_3.Get(), (rv_3?) => 35, "Var.Set"));
        const _11:TestBuilder=Test_1("Update");
        const rv:Var<number>=_c_3.Create_1<number>(4);
        _c_3.Update<number>(rv, (y:number) => 16+y|0);
        _11.Run<Var<number>>(Runner_1.Yield<Var<number>>(rv).Equal<number>((rv_3:Var<number>) => rv_3.Get(), (rv_3?) => 20));
        const _12:TestBuilder=Test_1("SetFinal");
        const rv_1:Var<number>=_c_3.Create_1<number>(5);
        _c_3.SetFinal<number>(rv_1, 27);
        _12.Run<Var<number>>(Runner_1.Yield<Var<number>>(rv_1).EqualMsg<number>((rv_3:Var<number>) => rv_3.Get(), (rv_3?) => 27, "SetFinal sets").For<Var<number>>((a:Var<number>) => {
          a.Set(33);
          return Runner_1.Yield<Var<number>>(a);
        }).EqualMsg<number>((rv_3:Var<number>) => rv_3.Get(), (rv_3?) => 27, "Subsequently setting changes nothing"));
        const _13:TestBuilder=Test_1("View");
        const rv_2:Var<number>=_c_3.Create_1<number>(3);
        _13.Run<[Var<number>, ((a:AsyncBody<number>) => void)]>(Runner_1.Yield<[Var<number>, ((a:AsyncBody<number>) => void)]>(([rv_2, GetAsync_1<number>(rv_2.View)]as [Var<number>, any])).EqualMsgAsync<number>((t:[Var<number>, any]) => t[1], (t?) => 3, "initial").For<[Var<number>, ((a:AsyncBody<number>) => void)]>((a:[Var<number>, any]) => {
          const rv_3:Var<number>=a[0];
          rv_3.Set(57);
          return Runner_1.Yield<[Var<number>, ((a:AsyncBody<number>) => void)]>(([rv_3, a[1]]as [Var<number>, any]));
        }).EqualMsgAsync<number>((t:[Var<number>, any]) => t[1], (t?) => 57, "after set"));
      }};
      globalThis.QUnit.module(((s as {name:string,run:((a?:void) => void)})).name);
      this.VarTest=(s as {name:string,run:((a?:void) => void)});
      const _3:TestCategoryBuilder=TestCategory_2("View");
      const s_1={name:_3.name, run:() => {
        Test_1("Const").Run<((a:AsyncBody<number>) => void)>(Runner_1.Yield<((a:AsyncBody<number>) => void)>(GetAsync_1(Const_3<number>(12))).EqualAsync<number>((v_2) => v_2, (v_2?) => 12));
        const _11:TestBuilder=Test_1("ConstAsync");
        const f_1=() =>(((Return_1<number>(86))as any)as ((a:AsyncBody<number>) => void));
        const a:any=(((Delay_1<any>((_33, _34) =>((((f_1 as any)as ((a?:void) => ((a:AsyncBody<any>) => void))))(_33))(_34)))as any)as ((a:AsyncBody<number>) => void));
        _11.Run<[((a:AsyncBody<number>) => void), ((a:AsyncBody<number>) => void)]>(Runner_1.Yield<[((a:AsyncBody<number>) => void), ((a:AsyncBody<number>) => void)]>(([a, GetAsync_1(ConstAsync_1<number>(a))]as [any, any])).EqualAsync<number>((t:[any, any]) => t[1], (t?) => 86));
        const _12:TestBuilder=Test_1("FromVar");
        const rv:Var<number>=_c_3.Create_1<number>(38);
        _12.Run<[Var<number>, ((a:AsyncBody<number>) => void)]>(Runner_1.Yield<[Var<number>, ((a:AsyncBody<number>) => void)]>(([rv, GetAsync_1(rv.View)]as [Var<number>, any])).EqualMsgAsync<number>((t:[Var<number>, any]) => t[1], (t?) => 38, "initial").For<[Var<number>, ((a:AsyncBody<number>) => void)]>((a_1:[Var<number>, any]) => {
          const rv_7:Var<number>=a_1[0];
          rv_7.Set(92);
          return Runner_1.Yield<[Var<number>, ((a:AsyncBody<number>) => void)]>(([rv_7, a_1[1]]as [Var<number>, any]));
        }).EqualMsgAsync<number>((t:[Var<number>, any]) => t[1], (t?) => 92, "after set"));
        const _13:TestBuilder=Test_1("Map");
        const count=[0];
        const rv_1:Var<number>=_c_3.Create_1<number>(7);
        _13.Run<[[number], Var<number>, ((a:AsyncBody<number>) => void)]>(Runner_1.Yield<[[number], Var<number>, ((a:AsyncBody<number>) => void)]>(([(count as [number]), rv_1, GetAsync_1(Map_5<number, number>((x:number) => {
          ((count as [number]))[0]=((count as [number]))[0]+1|0;
          return x+15|0;
        }, rv_1.View))]as [[number], Var<number>, any])).EqualMsgAsync<number>((t:[[number], Var<number>, any]) => t[2], (t?) =>(7 as any)+15|0, "initial").For<[[number], Var<number>, ((a:AsyncBody<number>) => void)]>((a_1:[[number], Var<number>, any]) => {
          const rv_7:Var<number>=a_1[1];
          rv_7.Set(23);
          return Runner_1.Yield<[[number], Var<number>, ((a:AsyncBody<number>) => void)]>(([a_1[0], rv_7, a_1[2]]as [[number], Var<number>, any]));
        }).EqualMsgAsync<number>((t:[[number], Var<number>, any]) => t[2], (t?) =>(23 as any)+15|0, "after set").EqualMsg<number>((t:[[number], Var<number>, any]) => t[0][0], (t?) => 2, "function call count"));
        const _14:TestBuilder=Test_1("MapCached");
        const count_1=[0];
        const rv_2:Var<number>=_c_3.Create_1<number>(9);
        _14.Run<[[number], Var<number>, ((a:AsyncBody<number>) => void)]>(Runner_1.Yield<[[number], Var<number>, ((a:AsyncBody<number>) => void)]>(([(count_1 as [number]), rv_2, GetAsync_1(MapCached_1<number, number>((x:number) => {
          ((count_1 as [number]))[0]=((count_1 as [number]))[0]+1|0;
          return x+21|0;
        }, rv_2.View))]as [[number], Var<number>, any])).EqualMsgAsync<number>((t:[[number], Var<number>, any]) => t[2], (t?) =>(9 as any)+21|0, "initial").For<[[number], Var<number>, ((a:AsyncBody<number>) => void)]>((a_1:[[number], Var<number>, any]) => {
          const rv_7:Var<number>=a_1[1];
          rv_7.Set(66);
          return Runner_1.Yield<[[number], Var<number>, ((a:AsyncBody<number>) => void)]>(([a_1[0], rv_7, a_1[2]]as [[number], Var<number>, any]));
        }).EqualMsgAsync<number>((t:[[number], Var<number>, any]) => t[2], (t?) =>(66 as any)+21|0, "after set").For<[[number], Var<number>, ((a:AsyncBody<number>) => void)]>((a_1:[[number], Var<number>, any]) => {
          const rv_7:Var<number>=a_1[1];
          rv_7.Set(66);
          return Runner_1.Yield<[[number], Var<number>, ((a:AsyncBody<number>) => void)]>(([a_1[0], rv_7, a_1[2]]as [[number], Var<number>, any]));
        }).EqualMsgAsync<number>((t:[[number], Var<number>, any]) => t[2], (t?) =>(66 as any)+21|0, "after set to the same value").EqualMsg<number>((t:[[number], Var<number>, any]) => t[0][0], (t?) => 2, "function call count"));
        const _15:TestBuilder=Test_1("MapCachedBy");
        const count_2=[0];
        const rv_3:Var<number>=_c_3.Create_1<number>(9);
        _15.Run<[[number], Var<number>, ((a:AsyncBody<number>) => void)]>(Runner_1.Yield<[[number], Var<number>, ((a:AsyncBody<number>) => void)]>(([(count_2 as [number]), rv_3, GetAsync_1(MapCachedBy_2<number, number>((_33, _34) => _33%10===_34%10, (x:number) => {
          ((count_2 as [number]))[0]=((count_2 as [number]))[0]+1|0;
          return x+21|0;
        }, rv_3.View))]as [[number], Var<number>, any])).EqualMsgAsync<number>((t:[[number], Var<number>, any]) => t[2], (t?) =>(9 as any)+21|0, "initial").For<[[number], Var<number>, ((a:AsyncBody<number>) => void)]>((a_1:[[number], Var<number>, any]) => {
          const rv_7:Var<number>=a_1[1];
          rv_7.Set(66);
          return Runner_1.Yield<[[number], Var<number>, ((a:AsyncBody<number>) => void)]>(([a_1[0], rv_7, a_1[2]]as [[number], Var<number>, any]));
        }).EqualMsgAsync<number>((t:[[number], Var<number>, any]) => t[2], (t?) =>(66 as any)+21|0, "after set").For<[[number], Var<number>, ((a:AsyncBody<number>) => void)]>((a_1:[[number], Var<number>, any]) => {
          const rv_7:Var<number>=a_1[1];
          rv_7.Set(56);
          return Runner_1.Yield<[[number], Var<number>, ((a:AsyncBody<number>) => void)]>(([a_1[0], rv_7, a_1[2]]as [[number], Var<number>, any]));
        }).EqualMsgAsync<number>((t:[[number], Var<number>, any]) => t[2], (t?) =>(66 as any)+21|0, "after set to the same value").EqualMsg<number>((t:[[number], Var<number>, any]) => t[0][0], (t?) => 2, "function call count"));
        const _16:TestBuilder=Test_1("MapAsync");
        const count_3=[0];
        const rv_4:Var<number>=_c_3.Create_1<number>(11);
        _16.Run<[[number], Var<number>, ((a:AsyncBody<number>) => void)]>(Runner_1.Yield<[[number], Var<number>, ((a:AsyncBody<number>) => void)]>(([(count_3 as [number]), rv_4, GetAsync_1(MapAsync_3<number, number>((x:number) => {
          const f_2=() => {
            ((count_3 as [number]))[0]=((count_3 as [number]))[0]+1|0;
            return(((Return_1<number>(Math.imul(x, 43)))as any)as ((a:AsyncBody<number>) => void));
          };
          return(((Delay_1<any>((_33, _34) =>((((f_2 as any)as ((a?:void) => ((a:AsyncBody<any>) => void))))(_33))(_34)))as any)as ((a:AsyncBody<number>) => void));
        }, rv_4.View))]as [[number], Var<number>, any])).EqualMsgAsync<number>((t:[[number], Var<number>, any]) => t[2], (t?) => Math.imul(11, 43), "initial").For<[[number], Var<number>, ((a:AsyncBody<number>) => void)]>((a_1:[[number], Var<number>, any]) => {
          const rv_7:Var<number>=a_1[1];
          rv_7.Set(45);
          return Runner_1.Yield<[[number], Var<number>, ((a:AsyncBody<number>) => void)]>(([a_1[0], rv_7, a_1[2]]as [[number], Var<number>, any]));
        }).EqualMsgAsync<number>((t:[[number], Var<number>, any]) => t[2], (t?) => Math.imul(45, 43), "after set").EqualMsg<number>((t:[[number], Var<number>, any]) => t[0][0], (t?) => 2, "function call count"));
        const _17:TestBuilder=Test_1("Map2");
        const count_4=[0];
        const rv1:Var<number>=_c_3.Create_1<number>(29);
        const rv2:Var<number>=_c_3.Create_1<number>(8);
        _17.Run<[[number], Var<number>, Var<number>, ((a:AsyncBody<number>) => void)]>(Runner_1.Yield<[[number], Var<number>, Var<number>, ((a:AsyncBody<number>) => void)]>(([(count_4 as [number]), rv1, rv2, GetAsync_1(Map2_2<number, number, number>((_33, _34) => {
          ((count_4 as [number]))[0]=((count_4 as [number]))[0]+1|0;
          return Math.imul(_33, _34);
        }, rv1.View, rv2.View))]as [[number], Var<number>, Var<number>, any])).EqualMsgAsync<number>((t:[[number], Var<number>, Var<number>, any]) => t[3], (t?) => Math.imul(29, 8), "initial").For<[[number], Var<number>, Var<number>, ((a:AsyncBody<number>) => void)]>((a_1:[[number], Var<number>, Var<number>, any]) => {
          const rv1_8:Var<number>=a_1[1];
          rv1_8.Set(78);
          return Runner_1.Yield<[[number], Var<number>, Var<number>, ((a:AsyncBody<number>) => void)]>(([a_1[0], rv1_8, a_1[2], a_1[3]]as [[number], Var<number>, Var<number>, any]));
        }).EqualMsgAsync<number>((t:[[number], Var<number>, Var<number>, any]) => t[3], (t?) => Math.imul(78, 8), "after set v1").For<[[number], Var<number>, Var<number>, ((a:AsyncBody<number>) => void)]>((a_1:[[number], Var<number>, Var<number>, any]) => {
          const rv2_8:Var<number>=a_1[2];
          rv2_8.Set(30);
          return Runner_1.Yield<[[number], Var<number>, Var<number>, ((a:AsyncBody<number>) => void)]>(([a_1[0], a_1[1], rv2_8, a_1[3]]as [[number], Var<number>, Var<number>, any]));
        }).EqualMsgAsync<number>((t:[[number], Var<number>, Var<number>, any]) => t[3], (t?) => Math.imul(78, 30), "after set v2").EqualMsg<number>((t:[[number], Var<number>, Var<number>, any]) => t[0][0], (t?) => 3, "function call count"));
        const _18:TestBuilder=Test_1("MapAsync2");
        const count_5=[0];
        const rv1_1:Var<number>=_c_3.Create_1<number>(36);
        const rv2_1:Var<number>=_c_3.Create_1<number>(22);
        _18.Run<[[number], Var<number>, Var<number>, ((a:AsyncBody<number>) => void)]>(Runner_1.Yield<[[number], Var<number>, Var<number>, ((a:AsyncBody<number>) => void)]>(([(count_5 as [number]), rv1_1, rv2_1, GetAsync_1(MapAsync2_1<number, number, number>((_33, _34) => {
          const f_2=() => {
            ((count_5 as [number]))[0]=((count_5 as [number]))[0]+1|0;
            return(((Return_1<number>(_33-_34|0))as any)as ((a:AsyncBody<number>) => void));
          };
          return(((Delay_1<any>((_35, _36) =>((((f_2 as any)as ((a?:void) => ((a:AsyncBody<any>) => void))))(_35))(_36)))as any)as ((a:AsyncBody<number>) => void));
        }, rv1_1.View, rv2_1.View))]as [[number], Var<number>, Var<number>, any])).EqualMsgAsync<number>((t:[[number], Var<number>, Var<number>, any]) => t[3], (t?) =>(36 as any)-22|0, "initial").For<[[number], Var<number>, Var<number>, ((a:AsyncBody<number>) => void)]>((a_1:[[number], Var<number>, Var<number>, any]) => {
          const rv1_8:Var<number>=a_1[1];
          rv1_8.Set(82);
          return Runner_1.Yield<[[number], Var<number>, Var<number>, ((a:AsyncBody<number>) => void)]>(([a_1[0], rv1_8, a_1[2], a_1[3]]as [[number], Var<number>, Var<number>, any]));
        }).EqualMsgAsync<number>((t:[[number], Var<number>, Var<number>, any]) => t[3], (t?) =>(82 as any)-22|0, "after set v1").For<[[number], Var<number>, Var<number>, ((a:AsyncBody<number>) => void)]>((a_1:[[number], Var<number>, Var<number>, any]) => {
          const rv2_8:Var<number>=a_1[2];
          rv2_8.Set(13);
          return Runner_1.Yield<[[number], Var<number>, Var<number>, ((a:AsyncBody<number>) => void)]>(([a_1[0], a_1[1], rv2_8, a_1[3]]as [[number], Var<number>, Var<number>, any]));
        }).EqualMsgAsync<number>((t:[[number], Var<number>, Var<number>, any]) => t[3], (t?) =>(82 as any)-13|0, "after set v2").EqualMsg<number>((t:[[number], Var<number>, Var<number>, any]) => t[0][0], (t?) => 3, "function call count"));
        const _19:TestBuilder=Test_1("Apply");
        const count_6=[0];
        const rv1_2:Var<((a:number) => number)>=_c_3.Create_1<((a:number) => number)>((x:number) => {
          ((count_6 as [number]))[0]=((count_6 as [number]))[0]+1|0;
          return x+5|0;
        });
        const rv2_2:Var<number>=_c_3.Create_1<number>(57);
        _19.Run<[[number], Var<((a:number) => number)>, Var<number>, ((a:AsyncBody<number>) => void)]>(Runner_1.Yield<[[number], Var<((a:number) => number)>, Var<number>, ((a:AsyncBody<number>) => void)]>(([(count_6 as [number]), rv1_2, rv2_2, GetAsync_1(Apply_1<number, number>(rv1_2.View, rv2_2.View))]as [[number], Var<((a:number) => number)>, Var<number>, any])).EqualMsgAsync<number>((t:[[number], Var<((a:number) => number)>, Var<number>, any]) => t[3], (t?) =>(57 as any)+5|0, "initial").For<[[number], Var<((a:number) => number)>, Var<number>, ((a:AsyncBody<number>) => void)]>((a_1:[[number], Var<((a:number) => number)>, Var<number>, any]) => {
          const rv1_8:Var<((a:number) => number)>=a_1[1];
          const count_8:[number]=a_1[0];
          rv1_8.Set((x:number) => {
            count_8[0]=count_8[0]+1|0;
            return Math.imul(x, 4);
          });
          return Runner_1.Yield<[[number], Var<((a:number) => number)>, Var<number>, ((a:AsyncBody<number>) => void)]>(([count_8, rv1_8, a_1[2], a_1[3]]as [[number], Var<((a:number) => number)>, Var<number>, any]));
        }).EqualMsgAsync<number>((t:[[number], Var<((a:number) => number)>, Var<number>, any]) => t[3], (t?) => Math.imul(57, 4), "after set v1").For<[[number], Var<((a:number) => number)>, Var<number>, ((a:AsyncBody<number>) => void)]>((a_1:[[number], Var<((a:number) => number)>, Var<number>, any]) => {
          const rv2_8:Var<number>=a_1[2];
          rv2_8.Set(33);
          return Runner_1.Yield<[[number], Var<((a:number) => number)>, Var<number>, ((a:AsyncBody<number>) => void)]>(([a_1[0], a_1[1], rv2_8, a_1[3]]as [[number], Var<((a:number) => number)>, Var<number>, any]));
        }).EqualMsgAsync<number>((t:[[number], Var<((a:number) => number)>, Var<number>, any]) => t[3], (t?) => Math.imul(33, 4), "after set v2").EqualMsg<number>((t:[[number], Var<((a:number) => number)>, Var<number>, any]) => t[0][0], (t?) => 3, "function call count"));
        const _20:TestBuilder=Test_1("Join");
        const count_7=[0];
        const rv1_3:Var<number>=_c_3.Create_1<number>(76);
        const rv2_3:Var<(() => Snap<number>)>=_c_3.Create_1<(() => Snap<number>)>(rv1_3.View);
        _20.Run<[[number], Var<number>, Var<(() => Snap<number>)>, ((a:AsyncBody<number>) => void)]>(Runner_1.Yield<[[number], Var<number>, Var<(() => Snap<number>)>, ((a:AsyncBody<number>) => void)]>(([(count_7 as [number]), rv1_3, rv2_3, GetAsync_1(Join_2<number>(Map_5<(() => Snap<number>), (() => Snap<number>)>((x:(() => Snap<number>)) => {
          ((count_7 as [number]))[0]=((count_7 as [number]))[0]+1|0;
          return x;
        }, rv2_3.View)))]as [[number], Var<number>, Var<(() => Snap<number>)>, any])).EqualMsgAsync<number>((t:[[number], Var<number>, Var<(() => Snap<number>)>, any]) => t[3], (t?) => 76, "initial").For<[[number], Var<number>, Var<(() => Snap<number>)>, ((a:AsyncBody<number>) => void)]>((a_1:[[number], Var<number>, Var<(() => Snap<number>)>, any]) => {
          const rv1_8:Var<number>=a_1[1];
          rv1_8.Set(44);
          return Runner_1.Yield<[[number], Var<number>, Var<(() => Snap<number>)>, ((a:AsyncBody<number>) => void)]>(([a_1[0], rv1_8, a_1[2], a_1[3]]as [[number], Var<number>, Var<(() => Snap<number>)>, any]));
        }).EqualMsgAsync<number>((t:[[number], Var<number>, Var<(() => Snap<number>)>, any]) => t[3], (t?) => 44, "after set inner").For<[[number], Var<number>, Var<(() => Snap<number>)>, ((a:AsyncBody<number>) => void)]>((a_1:[[number], Var<number>, Var<(() => Snap<number>)>, any]) => {
          const rv2_8:Var<(() => Snap<number>)>=a_1[2];
          const count_8:[number]=a_1[0];
          rv2_8.Set(Map_5<number, number>((x:number) => {
            count_8[0]=count_8[0]+1|0;
            return x;
          }, Const_3<number>(39)));
          return Runner_1.Yield<[[number], Var<number>, Var<(() => Snap<number>)>, ((a:AsyncBody<number>) => void)]>(([count_8, a_1[1], rv2_8, a_1[3]]as [[number], Var<number>, Var<(() => Snap<number>)>, any]));
        }).EqualMsgAsync<number>((t:[[number], Var<number>, Var<(() => Snap<number>)>, any]) => t[3], (t?) => 39, "after set outer").EqualMsg<number>((t:[[number], Var<number>, Var<(() => Snap<number>)>, any]) => t[0][0], (t?) => 3, "function call count"));
        const _21:TestBuilder=Test_1("Bind");
        const outerCount=[0];
        const innerCount=[0];
        const rv1_4:Var<number>=_c_3.Create_1<number>(93);
        const rv2_4:Var<number>=_c_3.Create_1<number>(27);
        _21.Run<[[number], [number], Var<number>, Var<number>, ((a:AsyncBody<number>) => void)]>(Runner_1.Yield<[[number], [number], Var<number>, Var<number>, ((a:AsyncBody<number>) => void)]>(([(outerCount as [number]), (innerCount as [number]), rv1_4, rv2_4, GetAsync_1(BindInner_1<number, number>((x:number) => {
          ((outerCount as [number]))[0]=((outerCount as [number]))[0]+1|0;
          return Map_5<number, number>((y:number) => {
            ((innerCount as [number]))[0]=((innerCount as [number]))[0]+1|0;
            return x+y|0;
          }, rv1_4.View);
        }, rv2_4.View))]as [[number], [number], Var<number>, Var<number>, any])).EqualMsgAsync<number>((t:[[number], [number], Var<number>, Var<number>, any]) => t[4], (t?) =>(93 as any)+27|0, "initial").For<[[number], [number], Var<number>, Var<number>, ((a:AsyncBody<number>) => void)]>((a_1:[[number], [number], Var<number>, Var<number>, any]) => {
          const rv1_8:Var<number>=a_1[2];
          rv1_8.Set(74);
          return Runner_1.Yield<[[number], [number], Var<number>, Var<number>, ((a:AsyncBody<number>) => void)]>(([a_1[0], a_1[1], rv1_8, a_1[3], a_1[4]]as [[number], [number], Var<number>, Var<number>, any]));
        }).EqualMsgAsync<number>((t:[[number], [number], Var<number>, Var<number>, any]) => t[4], (t?) =>(74 as any)+27|0, "after set inner").For<[[number], [number], Var<number>, Var<number>, ((a:AsyncBody<number>) => void)]>((a_1:[[number], [number], Var<number>, Var<number>, any]) => {
          const rv2_8:Var<number>=a_1[3];
          rv2_8.Set(22);
          return Runner_1.Yield<[[number], [number], Var<number>, Var<number>, ((a:AsyncBody<number>) => void)]>(([a_1[0], a_1[1], a_1[2], rv2_8, a_1[4]]as [[number], [number], Var<number>, Var<number>, any]));
        }).EqualMsgAsync<number>((t:[[number], [number], Var<number>, Var<number>, any]) => t[4], (t?) =>(74 as any)+22|0, "after set outer").EqualMsg<[number, number]>((t:[[number], [number], Var<number>, Var<number>, any]) =>([t[0][0], t[1][0]]as [number, number]), (t?) =>([2, 3]as [number, number]), "function call count"));
        const _22:TestBuilder=Test_1("Bind with outside Map");
        const outerCount_1=[0];
        const innerCount1=[0];
        const innerCount2=[0];
        const o:Var<boolean>=_c_3.Create_1<boolean>(true);
        const i1:Var<number>=_c_3.Create_1<number>(1);
        const i2:Var<number>=_c_3.Create_1<number>(2);
        const m1:(() => Snap<number>)=Map_5<number, number>((x:number) => {
          ((innerCount1 as [number]))[0]=((innerCount1 as [number]))[0]+1|0;
          return Math.imul(x, x);
        }, i1.View);
        const m2:(() => Snap<number>)=Map_5<number, number>((x:number) => {
          ((innerCount2 as [number]))[0]=((innerCount2 as [number]))[0]+1|0;
          return Math.imul(x, x);
        }, i2.View);
        _22.Run<[[number], [number], [number], Var<boolean>, Var<number>, Var<number>, (() => Snap<number>), (() => Snap<number>), ((a:AsyncBody<number>) => void)]>(Runner_1.Yield<[[number], [number], [number], Var<boolean>, Var<number>, Var<number>, (() => Snap<number>), (() => Snap<number>), ((a:AsyncBody<number>) => void)]>(([(outerCount_1 as [number]), (innerCount1 as [number]), (innerCount2 as [number]), o, i1, i2, m1, m2, GetAsync_1(Bind_3<boolean, number>((x:boolean) => {
          ((outerCount_1 as [number]))[0]=((outerCount_1 as [number]))[0]+1|0;
          return x?m1:m2;
        }, o.View))]as [[number], [number], [number], Var<boolean>, Var<number>, Var<number>, (() => Snap<number>), (() => Snap<number>), any])).EqualMsgAsync<number>((t:[[number], [number], [number], Var<boolean>, Var<number>, Var<number>, (() => Snap<number>), (() => Snap<number>), any]) => t[8], (t?) => 1, "initial").For<[[number], [number], [number], Var<boolean>, Var<number>, Var<number>, (() => Snap<number>), (() => Snap<number>), ((a:AsyncBody<number>) => void)]>((a_1:[[number], [number], [number], Var<boolean>, Var<number>, Var<number>, (() => Snap<number>), (() => Snap<number>), any]) => {
          const i1_2:Var<number>=a_1[4];
          i1_2.Set(3);
          return Runner_1.Yield<[[number], [number], [number], Var<boolean>, Var<number>, Var<number>, (() => Snap<number>), (() => Snap<number>), ((a:AsyncBody<number>) => void)]>(([a_1[0], a_1[1], a_1[2], a_1[3], i1_2, a_1[5], a_1[6], a_1[7], a_1[8]]as [[number], [number], [number], Var<boolean>, Var<number>, Var<number>, (() => Snap<number>), (() => Snap<number>), any]));
        }).EqualMsgAsync<number>((t:[[number], [number], [number], Var<boolean>, Var<number>, Var<number>, (() => Snap<number>), (() => Snap<number>), any]) => t[8], (t?) => 9, "after set inner").For<[[number], [number], [number], Var<boolean>, Var<number>, Var<number>, (() => Snap<number>), (() => Snap<number>), ((a:AsyncBody<number>) => void)]>((a_1:[[number], [number], [number], Var<boolean>, Var<number>, Var<number>, (() => Snap<number>), (() => Snap<number>), any]) => {
          const o_2:Var<boolean>=a_1[3];
          o_2.Set(true);
          return Runner_1.Yield<[[number], [number], [number], Var<boolean>, Var<number>, Var<number>, (() => Snap<number>), (() => Snap<number>), ((a:AsyncBody<number>) => void)]>(([a_1[0], a_1[1], a_1[2], o_2, a_1[4], a_1[5], a_1[6], a_1[7], a_1[8]]as [[number], [number], [number], Var<boolean>, Var<number>, Var<number>, (() => Snap<number>), (() => Snap<number>), any]));
        }).EqualMsgAsync<number>((t:[[number], [number], [number], Var<boolean>, Var<number>, Var<number>, (() => Snap<number>), (() => Snap<number>), any]) => t[8], (t?) => 9, "after set outer unchanged").For<[[number], [number], [number], Var<boolean>, Var<number>, Var<number>, (() => Snap<number>), (() => Snap<number>), ((a:AsyncBody<number>) => void)]>((a_1:[[number], [number], [number], Var<boolean>, Var<number>, Var<number>, (() => Snap<number>), (() => Snap<number>), any]) => {
          const o_2:Var<boolean>=a_1[3];
          o_2.Set(false);
          return Runner_1.Yield<[[number], [number], [number], Var<boolean>, Var<number>, Var<number>, (() => Snap<number>), (() => Snap<number>), ((a:AsyncBody<number>) => void)]>(([a_1[0], a_1[1], a_1[2], o_2, a_1[4], a_1[5], a_1[6], a_1[7], a_1[8]]as [[number], [number], [number], Var<boolean>, Var<number>, Var<number>, (() => Snap<number>), (() => Snap<number>), any]));
        }).EqualMsgAsync<number>((t:[[number], [number], [number], Var<boolean>, Var<number>, Var<number>, (() => Snap<number>), (() => Snap<number>), any]) => t[8], (t?) => 4, "after set outer").EqualMsg<[number, number, number]>((t:[[number], [number], [number], Var<boolean>, Var<number>, Var<number>, (() => Snap<number>), (() => Snap<number>), any]) =>([t[0][0], t[1][0], t[2][0]]as [number, number, number]), (t?) =>([3, 2, 1]as [number, number, number]), "function call count"));
        const _23:TestBuilder=Test_1("BindInner with outside Map");
        const outerCount_2=[0];
        const innerCount1_1=[0];
        const innerCount2_1=[0];
        const o_1:Var<boolean>=_c_3.Create_1<boolean>(true);
        const i1_1:Var<number>=_c_3.Create_1<number>(1);
        const i2_1:Var<number>=_c_3.Create_1<number>(2);
        const m1_1:(() => Snap<number>)=Map_5<number, number>((x:number) => {
          ((innerCount1_1 as [number]))[0]=((innerCount1_1 as [number]))[0]+1|0;
          return Math.imul(x, x);
        }, i1_1.View);
        const m2_1:(() => Snap<number>)=Map_5<number, number>((x:number) => {
          ((innerCount2_1 as [number]))[0]=((innerCount2_1 as [number]))[0]+1|0;
          return Math.imul(x, x);
        }, i2_1.View);
        _23.Run<[[number], [number], [number], Var<boolean>, Var<number>, Var<number>, (() => Snap<number>), (() => Snap<number>), ((a:AsyncBody<number>) => void)]>(Runner_1.Yield<[[number], [number], [number], Var<boolean>, Var<number>, Var<number>, (() => Snap<number>), (() => Snap<number>), ((a:AsyncBody<number>) => void)]>(([(outerCount_2 as [number]), (innerCount1_1 as [number]), (innerCount2_1 as [number]), o_1, i1_1, i2_1, m1_1, m2_1, GetAsync_1(BindInner_1<boolean, number>((x:boolean) => {
          ((outerCount_2 as [number]))[0]=((outerCount_2 as [number]))[0]+1|0;
          return x?m1_1:m2_1;
        }, o_1.View))]as [[number], [number], [number], Var<boolean>, Var<number>, Var<number>, (() => Snap<number>), (() => Snap<number>), any])).EqualMsgAsync<number>((t:[[number], [number], [number], Var<boolean>, Var<number>, Var<number>, (() => Snap<number>), (() => Snap<number>), any]) => t[8], (t?) => 1, "initial").For<[[number], [number], [number], Var<boolean>, Var<number>, Var<number>, (() => Snap<number>), (() => Snap<number>), ((a:AsyncBody<number>) => void)]>((a_1:[[number], [number], [number], Var<boolean>, Var<number>, Var<number>, (() => Snap<number>), (() => Snap<number>), any]) => {
          const i1_2:Var<number>=a_1[4];
          i1_2.Set(3);
          return Runner_1.Yield<[[number], [number], [number], Var<boolean>, Var<number>, Var<number>, (() => Snap<number>), (() => Snap<number>), ((a:AsyncBody<number>) => void)]>(([a_1[0], a_1[1], a_1[2], a_1[3], i1_2, a_1[5], a_1[6], a_1[7], a_1[8]]as [[number], [number], [number], Var<boolean>, Var<number>, Var<number>, (() => Snap<number>), (() => Snap<number>), any]));
        }).EqualMsgAsync<number>((t:[[number], [number], [number], Var<boolean>, Var<number>, Var<number>, (() => Snap<number>), (() => Snap<number>), any]) => t[8], (t?) => 9, "after set inner").For<[[number], [number], [number], Var<boolean>, Var<number>, Var<number>, (() => Snap<number>), (() => Snap<number>), ((a:AsyncBody<number>) => void)]>((a_1:[[number], [number], [number], Var<boolean>, Var<number>, Var<number>, (() => Snap<number>), (() => Snap<number>), any]) => {
          const o_2:Var<boolean>=a_1[3];
          o_2.Set(true);
          return Runner_1.Yield<[[number], [number], [number], Var<boolean>, Var<number>, Var<number>, (() => Snap<number>), (() => Snap<number>), ((a:AsyncBody<number>) => void)]>(([a_1[0], a_1[1], a_1[2], o_2, a_1[4], a_1[5], a_1[6], a_1[7], a_1[8]]as [[number], [number], [number], Var<boolean>, Var<number>, Var<number>, (() => Snap<number>), (() => Snap<number>), any]));
        }).EqualMsgAsync<number>((t:[[number], [number], [number], Var<boolean>, Var<number>, Var<number>, (() => Snap<number>), (() => Snap<number>), any]) => t[8], (t?) => 9, "after set outer unchanged").For<[[number], [number], [number], Var<boolean>, Var<number>, Var<number>, (() => Snap<number>), (() => Snap<number>), ((a:AsyncBody<number>) => void)]>((a_1:[[number], [number], [number], Var<boolean>, Var<number>, Var<number>, (() => Snap<number>), (() => Snap<number>), any]) => {
          const o_2:Var<boolean>=a_1[3];
          o_2.Set(false);
          return Runner_1.Yield<[[number], [number], [number], Var<boolean>, Var<number>, Var<number>, (() => Snap<number>), (() => Snap<number>), ((a:AsyncBody<number>) => void)]>(([a_1[0], a_1[1], a_1[2], o_2, a_1[4], a_1[5], a_1[6], a_1[7], a_1[8]]as [[number], [number], [number], Var<boolean>, Var<number>, Var<number>, (() => Snap<number>), (() => Snap<number>), any]));
        }).EqualMsgAsync<number>((t:[[number], [number], [number], Var<boolean>, Var<number>, Var<number>, (() => Snap<number>), (() => Snap<number>), any]) => t[8], (t?) => 4, "after set outer").EqualMsg<[number, number, number]>((t:[[number], [number], [number], Var<boolean>, Var<number>, Var<number>, (() => Snap<number>), (() => Snap<number>), any]) =>([t[0][0], t[1][0], t[2][0]]as [number, number, number]), (t?) =>([3, 3, 1]as [number, number, number]), "function call count"));
        const _24:TestBuilder=Test_1("UpdateWhile");
        const outerCount_3=[0];
        const innerCount_1=[0];
        const rv1_5:Var<boolean>=_c_3.Create_1<boolean>(false);
        const v1:(() => Snap<boolean>)=Map_5<boolean, boolean>((x:boolean) => {
          ((outerCount_3 as [number]))[0]=((outerCount_3 as [number]))[0]+1|0;
          return x;
        }, rv1_5.View);
        const rv2_5:Var<number>=_c_3.Create_1<number>(0);
        const v2:(() => Snap<number>)=Map_5<number, number>((x:number) => {
          ((innerCount_1 as [number]))[0]=((innerCount_1 as [number]))[0]+1|0;
          return x;
        }, rv2_5.View);
        _24.Run<[[number], [number], Var<boolean>, (() => Snap<boolean>), Var<number>, (() => Snap<number>), ((a:AsyncBody<number>) => void)]>(Runner_1.Yield<[[number], [number], Var<boolean>, (() => Snap<boolean>), Var<number>, (() => Snap<number>), ((a:AsyncBody<number>) => void)]>(([(outerCount_3 as [number]), (innerCount_1 as [number]), rv1_5, v1, rv2_5, v2, GetAsync_1(UpdateWhile_1<number>(1, v1, v2))]as [[number], [number], Var<boolean>, (() => Snap<boolean>), Var<number>, (() => Snap<number>), any])).EqualMsgAsync<number>((t:[[number], [number], Var<boolean>, (() => Snap<boolean>), Var<number>, (() => Snap<number>), any]) => t[6], (t?) => 1, "initial").For<[[number], [number], Var<boolean>, (() => Snap<boolean>), Var<number>, (() => Snap<number>), ((a:AsyncBody<number>) => void)]>((a_1:[[number], [number], Var<boolean>, (() => Snap<boolean>), Var<number>, (() => Snap<number>), any]) => {
          const rv2_8:Var<number>=a_1[4];
          rv2_8.Set(27);
          return Runner_1.Yield<[[number], [number], Var<boolean>, (() => Snap<boolean>), Var<number>, (() => Snap<number>), ((a:AsyncBody<number>) => void)]>(([a_1[0], a_1[1], a_1[2], a_1[3], rv2_8, a_1[5], a_1[6]]as [[number], [number], Var<boolean>, (() => Snap<boolean>), Var<number>, (() => Snap<number>), any]));
        }).EqualMsgAsync<number>((t:[[number], [number], Var<boolean>, (() => Snap<boolean>), Var<number>, (() => Snap<number>), any]) => t[6], (t?) => 1, "changing inner should have no effect").For<[[number], [number], Var<boolean>, (() => Snap<boolean>), Var<number>, (() => Snap<number>), ((a:AsyncBody<number>) => void)]>((a_1:[[number], [number], Var<boolean>, (() => Snap<boolean>), Var<number>, (() => Snap<number>), any]) => {
          const rv1_8:Var<boolean>=a_1[2];
          rv1_8.Set(true);
          return Runner_1.Yield<[[number], [number], Var<boolean>, (() => Snap<boolean>), Var<number>, (() => Snap<number>), ((a:AsyncBody<number>) => void)]>(([a_1[0], a_1[1], rv1_8, a_1[3], a_1[4], a_1[5], a_1[6]]as [[number], [number], Var<boolean>, (() => Snap<boolean>), Var<number>, (() => Snap<number>), any]));
        }).EqualMsgAsync<number>((t:[[number], [number], Var<boolean>, (() => Snap<boolean>), Var<number>, (() => Snap<number>), any]) => t[6], (t?) => 27, "after set pred true").For<[[number], [number], Var<boolean>, (() => Snap<boolean>), Var<number>, (() => Snap<number>), ((a:AsyncBody<number>) => void)]>((a_1:[[number], [number], Var<boolean>, (() => Snap<boolean>), Var<number>, (() => Snap<number>), any]) => {
          const rv2_8:Var<number>=a_1[4];
          rv2_8.Set(22);
          return Runner_1.Yield<[[number], [number], Var<boolean>, (() => Snap<boolean>), Var<number>, (() => Snap<number>), ((a:AsyncBody<number>) => void)]>(([a_1[0], a_1[1], a_1[2], a_1[3], rv2_8, a_1[5], a_1[6]]as [[number], [number], Var<boolean>, (() => Snap<boolean>), Var<number>, (() => Snap<number>), any]));
        }).EqualMsgAsync<number>((t:[[number], [number], Var<boolean>, (() => Snap<boolean>), Var<number>, (() => Snap<number>), any]) => t[6], (t?) => 22, "after set inner").For<[[number], [number], Var<boolean>, (() => Snap<boolean>), Var<number>, (() => Snap<number>), ((a:AsyncBody<number>) => void)]>((a_1:[[number], [number], Var<boolean>, (() => Snap<boolean>), Var<number>, (() => Snap<number>), any]) => {
          const rv1_8:Var<boolean>=a_1[2];
          rv1_8.Set(false);
          return Runner_1.Yield<[[number], [number], Var<boolean>, (() => Snap<boolean>), Var<number>, (() => Snap<number>), ((a:AsyncBody<number>) => void)]>(([a_1[0], a_1[1], rv1_8, a_1[3], a_1[4], a_1[5], a_1[6]]as [[number], [number], Var<boolean>, (() => Snap<boolean>), Var<number>, (() => Snap<number>), any]));
        }).EqualMsgAsync<number>((t:[[number], [number], Var<boolean>, (() => Snap<boolean>), Var<number>, (() => Snap<number>), any]) => t[6], (t?) => 22, "after set pred false").For<[[number], [number], Var<boolean>, (() => Snap<boolean>), Var<number>, (() => Snap<number>), ((a:AsyncBody<number>) => void)]>((a_1:[[number], [number], Var<boolean>, (() => Snap<boolean>), Var<number>, (() => Snap<number>), any]) => {
          const rv2_8:Var<number>=a_1[4];
          rv2_8.Set(0);
          return Runner_1.Yield<[[number], [number], Var<boolean>, (() => Snap<boolean>), Var<number>, (() => Snap<number>), ((a:AsyncBody<number>) => void)]>(([a_1[0], a_1[1], a_1[2], a_1[3], rv2_8, a_1[5], a_1[6]]as [[number], [number], Var<boolean>, (() => Snap<boolean>), Var<number>, (() => Snap<number>), any]));
        }).EqualMsgAsync<number>((t:[[number], [number], Var<boolean>, (() => Snap<boolean>), Var<number>, (() => Snap<number>), any]) => t[6], (t?) => 22, "changing inner should have no effect").EqualMsg<[number, number]>((t:[[number], [number], Var<boolean>, (() => Snap<boolean>), Var<number>, (() => Snap<number>), any]) =>([t[0][0], t[1][0]]as [number, number]), (t?) =>([3, 2]as [number, number]), "function call count"));
        const _25:TestBuilder=Test_1("SnapShotOn");
        const outerCount_4=[0];
        const innerCount_2=[0];
        const rv1_6:Var<void>=_c_3.Create_1<void>(void 0);
        const v1_1:(() => Snap<void>)=Map_5<void, void>(() => {
          ((outerCount_4 as [number]))[0]=((outerCount_4 as [number]))[0]+1|0;
        }, rv1_6.View);
        const rv2_6:Var<number>=_c_3.Create_1<number>(0);
        const v2_1:(() => Snap<number>)=Map_5<number, number>((x:number) => {
          ((innerCount_2 as [number]))[0]=((innerCount_2 as [number]))[0]+1|0;
          return x;
        }, rv2_6.View);
        _25.Run<[[number], [number], Var<void>, (() => Snap<void>), Var<number>, (() => Snap<number>), ((a:AsyncBody<number>) => void)]>(Runner_1.Yield<[[number], [number], Var<void>, (() => Snap<void>), Var<number>, (() => Snap<number>), ((a:AsyncBody<number>) => void)]>(([(outerCount_4 as [number]), (innerCount_2 as [number]), rv1_6, v1_1, rv2_6, v2_1, GetAsync_1(SnapshotOn_2<number, void>(1, v1_1, v2_1))]as [[number], [number], Var<void>, (() => Snap<void>), Var<number>, (() => Snap<number>), any])).EqualMsgAsync<number>((t:[[number], [number], Var<void>, (() => Snap<void>), Var<number>, (() => Snap<number>), any]) => t[6], (t?) => 1, "initial").For<[[number], [number], Var<void>, (() => Snap<void>), Var<number>, (() => Snap<number>), ((a:AsyncBody<number>) => void)]>((a_1:[[number], [number], Var<void>, (() => Snap<void>), Var<number>, (() => Snap<number>), any]) => {
          const rv2_8:Var<number>=a_1[4];
          rv2_8.Set(27);
          return Runner_1.Yield<[[number], [number], Var<void>, (() => Snap<void>), Var<number>, (() => Snap<number>), ((a:AsyncBody<number>) => void)]>(([a_1[0], a_1[1], a_1[2], a_1[3], rv2_8, a_1[5], a_1[6]]as [[number], [number], Var<void>, (() => Snap<void>), Var<number>, (() => Snap<number>), any]));
        }).EqualMsgAsync<number>((t:[[number], [number], Var<void>, (() => Snap<void>), Var<number>, (() => Snap<number>), any]) => t[6], (t?) => 1, "changing inner should have no effect").For<[[number], [number], Var<void>, (() => Snap<void>), Var<number>, (() => Snap<number>), ((a:AsyncBody<number>) => void)]>((a_1:[[number], [number], Var<void>, (() => Snap<void>), Var<number>, (() => Snap<number>), any]) => {
          const rv1_8:Var<void>=a_1[2];
          rv1_8.Set(void 0);
          return Runner_1.Yield<[[number], [number], Var<void>, (() => Snap<void>), Var<number>, (() => Snap<number>), ((a:AsyncBody<number>) => void)]>(([a_1[0], a_1[1], rv1_8, a_1[3], a_1[4], a_1[5], a_1[6]]as [[number], [number], Var<void>, (() => Snap<void>), Var<number>, (() => Snap<number>), any]));
        }).EqualMsgAsync<number>((t:[[number], [number], Var<void>, (() => Snap<void>), Var<number>, (() => Snap<number>), any]) => t[6], (t?) => 27, "after taking snapshot").For<[[number], [number], Var<void>, (() => Snap<void>), Var<number>, (() => Snap<number>), ((a:AsyncBody<number>) => void)]>((a_1:[[number], [number], Var<void>, (() => Snap<void>), Var<number>, (() => Snap<number>), any]) => {
          const rv2_8:Var<number>=a_1[4];
          rv2_8.Set(22);
          return Runner_1.Yield<[[number], [number], Var<void>, (() => Snap<void>), Var<number>, (() => Snap<number>), ((a:AsyncBody<number>) => void)]>(([a_1[0], a_1[1], a_1[2], a_1[3], rv2_8, a_1[5], a_1[6]]as [[number], [number], Var<void>, (() => Snap<void>), Var<number>, (() => Snap<number>), any]));
        }).EqualMsgAsync<number>((t:[[number], [number], Var<void>, (() => Snap<void>), Var<number>, (() => Snap<number>), any]) => t[6], (t?) => 27, "changing inner should have no effect").For<[[number], [number], Var<void>, (() => Snap<void>), Var<number>, (() => Snap<number>), ((a:AsyncBody<number>) => void)]>((a_1:[[number], [number], Var<void>, (() => Snap<void>), Var<number>, (() => Snap<number>), any]) => {
          const rv1_8:Var<void>=a_1[2];
          rv1_8.Set(void 0);
          return Runner_1.Yield<[[number], [number], Var<void>, (() => Snap<void>), Var<number>, (() => Snap<number>), ((a:AsyncBody<number>) => void)]>(([a_1[0], a_1[1], rv1_8, a_1[3], a_1[4], a_1[5], a_1[6]]as [[number], [number], Var<void>, (() => Snap<void>), Var<number>, (() => Snap<number>), any]));
        }).EqualMsgAsync<number>((t:[[number], [number], Var<void>, (() => Snap<void>), Var<number>, (() => Snap<number>), any]) => t[6], (t?) => 22, "after taking snapshot").EqualMsg<[number, number]>((t:[[number], [number], Var<void>, (() => Snap<void>), Var<number>, (() => Snap<number>), any]) =>([t[0][0], t[1][0]]as [number, number]), (t?) =>([3, 2]as [number, number]), "function call count"));
        const _26:TestBuilder=Test_1("Sequence");
        const seqCount=[0];
        const innerCount_3=[0];
        const rv1_7:Var<number>=_c_3.Create_1<number>(93);
        const rv2_7:Var<number>=_c_3.Create_1<number>(27);
        const v2_2:(() => Snap<number>)=Map_5<number, number>((x:number) => {
          ((innerCount_3 as [number]))[0]=((innerCount_3 as [number]))[0]+1|0;
          return x;
        }, rv2_7.View);
        const rvs:IEnumerable<(() => Snap<number>)>=Iterate(function*(){
          ((seqCount as [number]))[0]=((seqCount as [number]))[0]+1|0;
          yield rv1_7.View;
          if(((seqCount as [number]))[0]===2)yield v2_2;
        });
        _26.Run<[[number], [number], Var<number>, Var<number>, (() => Snap<number>), IEnumerable<(() => Snap<number>)>, ((a:AsyncBody<FSharpList<number>>) => void)]>(Runner_1.Yield<[[number], [number], Var<number>, Var<number>, (() => Snap<number>), IEnumerable<(() => Snap<number>)>, ((a:AsyncBody<FSharpList<number>>) => void)]>(([(seqCount as [number]), (innerCount_3 as [number]), rv1_7, rv2_7, v2_2, rvs, GetAsync_1(Map_5<IEnumerable<number>, FSharpList<number>>(ofSeq_2, Sequence_2<number>(rvs)))]as [[number], [number], Var<number>, Var<number>, (() => Snap<number>), IEnumerable<(() => Snap<number>)>, any])).EqualMsgAsync<FSharpList<number>>((t:[[number], [number], Var<number>, Var<number>, (() => Snap<number>), IEnumerable<(() => Snap<number>)>, any]) => t[6], (t?) => ofArray_1([93]), "initial").For<[[number], [number], Var<number>, Var<number>, (() => Snap<number>), IEnumerable<(() => Snap<number>)>, ((a:AsyncBody<FSharpList<number>>) => void)]>((a_1:[[number], [number], Var<number>, Var<number>, (() => Snap<number>), IEnumerable<(() => Snap<number>)>, any]) => {
          const rv1_8:Var<number>=a_1[2];
          rv1_8.Set(94);
          return Runner_1.Yield<[[number], [number], Var<number>, Var<number>, (() => Snap<number>), IEnumerable<(() => Snap<number>)>, ((a:AsyncBody<FSharpList<number>>) => void)]>(([a_1[0], a_1[1], rv1_8, a_1[3], a_1[4], a_1[5], a_1[6]]as [[number], [number], Var<number>, Var<number>, (() => Snap<number>), IEnumerable<(() => Snap<number>)>, any]));
        }).EqualMsgAsync<FSharpList<number>>((t:[[number], [number], Var<number>, Var<number>, (() => Snap<number>), IEnumerable<(() => Snap<number>)>, any]) => t[6], (t?) => ofArray_1([94, 27]), "setting an item").For<[[number], [number], Var<number>, Var<number>, (() => Snap<number>), IEnumerable<(() => Snap<number>)>, ((a:AsyncBody<FSharpList<number>>) => void)]>((a_1:[[number], [number], Var<number>, Var<number>, (() => Snap<number>), IEnumerable<(() => Snap<number>)>, any]) => {
          const rv2_8:Var<number>=a_1[3];
          rv2_8.Set(0);
          return Runner_1.Yield<[[number], [number], Var<number>, Var<number>, (() => Snap<number>), IEnumerable<(() => Snap<number>)>, ((a:AsyncBody<FSharpList<number>>) => void)]>(([a_1[0], a_1[1], a_1[2], rv2_8, a_1[4], a_1[5], a_1[6]]as [[number], [number], Var<number>, Var<number>, (() => Snap<number>), IEnumerable<(() => Snap<number>)>, any]));
        }).EqualMsgAsync<FSharpList<number>>((t:[[number], [number], Var<number>, Var<number>, (() => Snap<number>), IEnumerable<(() => Snap<number>)>, any]) => t[6], (t?) => ofArray_1([94]), "setting an item").For<[[number], [number], Var<number>, Var<number>, (() => Snap<number>), IEnumerable<(() => Snap<number>)>, ((a:AsyncBody<FSharpList<number>>) => void)]>((a_1:[[number], [number], Var<number>, Var<number>, (() => Snap<number>), IEnumerable<(() => Snap<number>)>, any]) => {
          const rv2_8:Var<number>=a_1[3];
          rv2_8.Set(1);
          return Runner_1.Yield<[[number], [number], Var<number>, Var<number>, (() => Snap<number>), IEnumerable<(() => Snap<number>)>, ((a:AsyncBody<FSharpList<number>>) => void)]>(([a_1[0], a_1[1], a_1[2], rv2_8, a_1[4], a_1[5], a_1[6]]as [[number], [number], Var<number>, Var<number>, (() => Snap<number>), IEnumerable<(() => Snap<number>)>, any]));
        }).EqualMsgAsync<FSharpList<number>>((t:[[number], [number], Var<number>, Var<number>, (() => Snap<number>), IEnumerable<(() => Snap<number>)>, any]) => t[6], (t?) => ofArray_1([94]), "setting an outside item").EqualMsg<[number, number]>((t:[[number], [number], Var<number>, Var<number>, (() => Snap<number>), IEnumerable<(() => Snap<number>)>, any]) =>([t[0][0], t[1][0]]as [number, number]), (t?) =>([3, 1]as [number, number]), "function call count"));
        const _27:TestBuilder=Test_1("Get");
        const rv_5:Var<number>=_c_3.Create_1<number>(53);
        _27.Run<[Var<number>, ((a:AsyncBody<number>) => void), (() => Snap<number>), ((a:AsyncBody<number>) => void)]>(Runner_1.Yield<[Var<number>, ((a:AsyncBody<number>) => void)]>(([rv_5, (((FromContinuations_1<number>((ok:((a:number) => void), a_1?, a_2?) => Get_3<number>(ok, rv_5.View)))as any)as ((a:AsyncBody<number>) => void))]as [Var<number>, any])).EqualMsgAsync<number>((t:[Var<number>, any]) => t[1], (t?) => 53, "initial").For<[Var<number>, ((a:AsyncBody<number>) => void)]>((a_1:[Var<number>, any]) => {
          const rv_7:Var<number>=a_1[0];
          rv_7.Set(84);
          return Runner_1.Yield<[Var<number>, ((a:AsyncBody<number>) => void)]>(([rv_7, a_1[1]]as [Var<number>, any]));
        }).EqualMsgAsync<number>((t:[Var<number>, any]) => t[1], (t?) => 84, "after set").For<[Var<number>, ((a:AsyncBody<number>) => void), (() => Snap<number>), ((a:AsyncBody<number>) => void)]>((a_1:[Var<number>, any]) => {
          const rv_7:Var<number>=a_1[0];
          const v_2:(() => Snap<number>)=MapAsync_3<number, number>((x:number) => {
            const f_2=() => {
              const f_3=() =>(((Return_1<number>(x))as any)as ((a:AsyncBody<number>) => void));
              return(((Bind_2<any, any>((((((Sleep_1(100))as any)as ((a:AsyncBody<void>) => void))as any)as ((a:AsyncBody<any>) => void)), (_33, _34) =>((((f_3 as any)as ((a:any) => ((a:AsyncBody<any>) => void))))(_33))(_34)))as any)as ((a:AsyncBody<number>) => void));
            };
            return(((Delay_1<any>((_33, _34) =>((((f_2 as any)as ((a?:void) => ((a:AsyncBody<any>) => void))))(_33))(_34)))as any)as ((a:AsyncBody<number>) => void));
          }, rv_7.View);
          return Runner_1.Yield<[Var<number>, ((a:AsyncBody<number>) => void), (() => Snap<number>), ((a:AsyncBody<number>) => void)]>(([rv_7, a_1[1], v_2, (((FromContinuations_1<number>((ok:((a:number) => void), a_2?, a_3?) => Get_3<number>(ok, v_2)))as any)as ((a:AsyncBody<number>) => void))]as [Var<number>, any, (() => Snap<number>), any]));
        }).EqualMsgAsync<number>((t:[Var<number>, any, (() => Snap<number>), any]) => t[3], (t?) => 84, "async before set").For<[Var<number>, ((a:AsyncBody<number>) => void), (() => Snap<number>), ((a:AsyncBody<number>) => void)]>((a_1:[Var<number>, any, (() => Snap<number>), any]) => {
          const rv_7:Var<number>=a_1[0];
          rv_7.Set(12);
          return Runner_1.Yield<[Var<number>, ((a:AsyncBody<number>) => void), (() => Snap<number>), ((a:AsyncBody<number>) => void)]>(([rv_7, a_1[1], a_1[2], a_1[3]]as [Var<number>, any, (() => Snap<number>), any]));
        }).EqualMsgAsync<number>((t:[Var<number>, any, (() => Snap<number>), any]) => t[3], (t?) => 12, "async after set"));
        const _28:TestBuilder=Test_1("GetAsync");
        const rv_6:Var<number>=_c_3.Create_1<number>(79);
        _28.Run<[Var<number>, ((a:AsyncBody<number>) => void), (() => Snap<number>), ((a:AsyncBody<number>) => void)]>(Runner_1.Yield<[Var<number>, ((a:AsyncBody<number>) => void)]>(([rv_6, GetAsync_1<number>(rv_6.View)]as [Var<number>, any])).EqualMsgAsync<number>((t:[Var<number>, any]) => t[1], (t?) => 79, "initial").For<[Var<number>, ((a:AsyncBody<number>) => void)]>((a_1:[Var<number>, any]) => {
          const rv_7:Var<number>=a_1[0];
          rv_7.Set(62);
          return Runner_1.Yield<[Var<number>, ((a:AsyncBody<number>) => void)]>(([rv_7, a_1[1]]as [Var<number>, any]));
        }).EqualMsgAsync<number>((t:[Var<number>, any]) => t[1], (t?) => 62, "after set").For<[Var<number>, ((a:AsyncBody<number>) => void), (() => Snap<number>), ((a:AsyncBody<number>) => void)]>((a_1:[Var<number>, any]) => {
          const rv_7:Var<number>=a_1[0];
          const v_2:(() => Snap<number>)=MapAsync_3<number, number>((x:number) => {
            const f_2=() => {
              const f_3=() =>(((Return_1<number>(x))as any)as ((a:AsyncBody<number>) => void));
              return(((Bind_2<any, any>((((((Sleep_1(100))as any)as ((a:AsyncBody<void>) => void))as any)as ((a:AsyncBody<any>) => void)), (_33, _34) =>((((f_3 as any)as ((a:any) => ((a:AsyncBody<any>) => void))))(_33))(_34)))as any)as ((a:AsyncBody<number>) => void));
            };
            return(((Delay_1<any>((_33, _34) =>((((f_2 as any)as ((a?:void) => ((a:AsyncBody<any>) => void))))(_33))(_34)))as any)as ((a:AsyncBody<number>) => void));
          }, rv_7.View);
          return Runner_1.Yield<[Var<number>, ((a:AsyncBody<number>) => void), (() => Snap<number>), ((a:AsyncBody<number>) => void)]>(([rv_7, a_1[1], v_2, GetAsync_1<number>(v_2)]as [Var<number>, any, (() => Snap<number>), any]));
        }).EqualMsgAsync<number>((t:[Var<number>, any, (() => Snap<number>), any]) => t[3], (t?) => 62, "async before set").For<[Var<number>, ((a:AsyncBody<number>) => void), (() => Snap<number>), ((a:AsyncBody<number>) => void)]>((a_1:[Var<number>, any, (() => Snap<number>), any]) => {
          const rv_7:Var<number>=a_1[0];
          rv_7.Set(43);
          return Runner_1.Yield<[Var<number>, ((a:AsyncBody<number>) => void), (() => Snap<number>), ((a:AsyncBody<number>) => void)]>(([rv_7, a_1[1], a_1[2], a_1[3]]as [Var<number>, any, (() => Snap<number>), any]));
        }).EqualMsgAsync<number>((t:[Var<number>, any, (() => Snap<number>), any]) => t[3], (t?) => 43, "async after set"));
        Test_1("V").Run<[(() => Snap<number>), (() => Snap<string>), (() => Snap<number>), (() => Snap<string>), (() => Snap<string>)]>(Runner_1.Yield<(() => Snap<number>)>(Const_3<number>(12)).EqualMsgAsync<number>(GetAsync_1, (vconst?) => 12, "Const").For<[(() => Snap<number>), (() => Snap<string>)]>((a_1:(() => Snap<number>)) => Runner_1.Yield<[(() => Snap<number>), (() => Snap<string>)]>(([a_1, Map_5<number, string>((_33) =>"b"+String(_33), a_1)]as [(() => Snap<number>), (() => Snap<string>)]))).EqualMsgAsync<string>((t:[(() => Snap<number>), (() => Snap<string>)]) => GetAsync_1<string>(t[1]), (t?) =>"b12", "Map").For<[(() => Snap<number>), (() => Snap<string>), (() => Snap<number>)]>((a_1:[(() => Snap<number>), (() => Snap<string>)]) => {
          const vconst:(() => Snap<number>)=a_1[0];
          return Runner_1.Yield<[(() => Snap<number>), (() => Snap<string>), (() => Snap<number>)]>(([vconst, a_1[1], Map_5<number, number>((_33) => _33+_33|0, vconst)]as [(() => Snap<number>), (() => Snap<string>), (() => Snap<number>)]));
        }).EqualMsgAsync<number>((t:[(() => Snap<number>), (() => Snap<string>), (() => Snap<number>)]) => GetAsync_1<number>(t[2]), (t?) => 24, "Map using the same view twice").For<[(() => Snap<number>), (() => Snap<string>), (() => Snap<number>), (() => Snap<string>)]>((a_1:[(() => Snap<number>), (() => Snap<string>), (() => Snap<number>)]) => {
          const vmap:(() => Snap<string>)=a_1[1];
          const vconst:(() => Snap<number>)=a_1[0];
          return Runner_1.Yield<[(() => Snap<number>), (() => Snap<string>), (() => Snap<number>), (() => Snap<string>)]>(([vconst, vmap, a_1[2], Map2_2<number, string, string>((_33, _34) => String(_33)+"c"+_34, vconst, vmap)]as [(() => Snap<number>), (() => Snap<string>), (() => Snap<number>), (() => Snap<string>)]));
        }).EqualMsgAsync<string>((t:[(() => Snap<number>), (() => Snap<string>), (() => Snap<number>), (() => Snap<string>)]) => GetAsync_1<string>(t[3]), (t?) =>"12cb12", "Map2").For<[(() => Snap<number>), (() => Snap<string>), (() => Snap<number>), (() => Snap<string>), (() => Snap<string>)]>((a_1:[(() => Snap<number>), (() => Snap<string>), (() => Snap<number>), (() => Snap<string>)]) => {
          const vmap2:(() => Snap<string>)=a_1[3];
          const vmap:(() => Snap<string>)=a_1[1];
          const vconst:(() => Snap<number>)=a_1[0];
          return Runner_1.Yield<[(() => Snap<number>), (() => Snap<string>), (() => Snap<number>), (() => Snap<string>), (() => Snap<string>)]>(([vconst, vmap, a_1[2], vmap2, Apply_1<number, string>(Map2_2<string, string, ((a:number) => string)>((_33, _34) =>(_35) => _33+"d"+_34+"e"+String(_35), vmap2, vmap), vconst)]as [(() => Snap<number>), (() => Snap<string>), (() => Snap<number>), (() => Snap<string>), (() => Snap<string>)]));
        }).EqualMsgAsync<string>((t:[(() => Snap<number>), (() => Snap<string>), (() => Snap<number>), (() => Snap<string>), (() => Snap<string>)]) => GetAsync_1<string>(t[4]), (t?) =>"12cb12db12e12", "Apply"));
        const _29:TestBuilder=Test_1("WithInit");
        const e:FSharpEvent<string>=new FSharpEvent<string>();
        _29.Run<[FSharpEvent<string>, (() => Snap<string>)]>(Runner_1.Yield<[FSharpEvent<string>, (() => Snap<string>)]>(([e, WithInit_2<string>("waiting", ConstAsync_1((((AwaitEvent_1<any>(((e.event)as any), null))as any)as ((a:AsyncBody<string>) => void))))]as [FSharpEvent<string>, (() => Snap<string>)])).EqualMsgAsync<string>((t:[FSharpEvent<string>, (() => Snap<string>)]) => GetAsync_1<string>(t[1]), (t?) =>"waiting", "Initial value").For<[FSharpEvent<string>, (() => Snap<string>)]>((a_1:[FSharpEvent<string>, (() => Snap<string>)]) => {
          const e_2:FSharpEvent<string>=a_1[0];
          e_2.event.Trigger("done");
          return Runner_1.Yield<[FSharpEvent<string>, (() => Snap<string>)]>(([e_2, a_1[1]]as [FSharpEvent<string>, (() => Snap<string>)]));
        }).EqualMsgAsync<string>((t:[FSharpEvent<string>, (() => Snap<string>)]) => GetAsync_1<string>(t[1]), (t?) =>"done", "Value after waiting"));
        const _30:TestBuilder=Test_1("WithInitOption");
        const e_1:FSharpEvent<string>=new FSharpEvent<string>();
        _30.Run<[FSharpEvent<string>, (() => Snap<FSharpOption<string>>)]>(Runner_1.Yield<[FSharpEvent<string>, (() => Snap<FSharpOption<string>>)]>(([e_1, WithInitOption_2(ConstAsync_1((((AwaitEvent_1<any>(((e_1.event)as any), null))as any)as ((a:AsyncBody<string>) => void))))]as [FSharpEvent<string>, (() => Snap<FSharpOption<string>>)])).EqualMsgAsync<FSharpOption<string>>((t:[FSharpEvent<string>, (() => Snap<FSharpOption<string>>)]) => GetAsync_1<FSharpOption<string>>(t[1]), (t?) => null, "Initial value").For<[FSharpEvent<string>, (() => Snap<FSharpOption<string>>)]>((a_1:[FSharpEvent<string>, (() => Snap<FSharpOption<string>>)]) => {
          const e_2:FSharpEvent<string>=a_1[0];
          e_2.event.Trigger("done");
          return Runner_1.Yield<[FSharpEvent<string>, (() => Snap<FSharpOption<string>>)]>(([e_2, a_1[1]]as [FSharpEvent<string>, (() => Snap<FSharpOption<string>>)]));
        }).EqualMsgAsync<FSharpOption<string>>((t:[FSharpEvent<string>, (() => Snap<FSharpOption<string>>)]) => GetAsync_1<FSharpOption<string>>(t[1]), (t?) =>((Some_1<string>("done"))as FSharpOption<string>), "Value after waiting"));
        const _31:TestBuilder=Test_1("Stress test");
        const n:number=400;
        const sheet:((Var<(() => Snap<number>)>)[])[]=init_5<Var<(() => Snap<number>)>>(n, n, (_33?, _34?) => _c_3.Create_1<(() => Snap<number>)>(Const_3<number>(0)));
        for(let i_1=1, _33=n-1|0;i_1<=_33;i_1++){
          const i:number=i_1;
          get2D_1<Var<(() => Snap<number>)>>(sheet, 0, i_1).Set(Join_2(get2D_1<Var<(() => Snap<number>)>>(sheet, 0, i_1-1|0).View));
          get2D_1<Var<(() => Snap<number>)>>(sheet, i_1, 0).Set(Join_2(get2D_1<Var<(() => Snap<number>)>>(sheet, i_1-1|0, 0).View));
          for(let j_1=1, _34=n-1|0;j_1<=_34;j_1++){
            const j:number=j_1;
            const set_2=(f_2:((a:number) => ((a:number) => number))) => {
              get2D_1<Var<(() => Snap<number>)>>(sheet, i, j).Set(Map2_2<number, number, number>((_35, _36) =>(f_2(_35))(_36), Join_2(get2D_1<Var<(() => Snap<number>)>>(sheet, i-1|0, j).View), Join_2(get2D_1<Var<(() => Snap<number>)>>(sheet, i, j-1|0).View)));
            };
            if(i_1===100&&j_1===100)set_2((a_1:number) =>(b:number) => {
              console.log("calculating value at (100, 100)");
              return(a_1+b|0)%1000000;
            });
            else i_1===(n-1|0)&&j_1===(n-1|0)?set_2((a_1:number) =>(b:number) => {
              console.log("calculating final value");
              return(a_1+b|0)%1000000;
            }):set_2((a_1:number) =>(b:number) =>(a_1+b|0)%1000000);
          }
        }
        _31.Run<any>(Runner_1.Yield<[number, ((Var<(() => Snap<number>)>)[])[]]>(([n, sheet]as [number, ((Var<(() => Snap<number>)>)[])[]])).EqualAsync<number>((t:[number, ((Var<(() => Snap<number>)>)[])[]]) => {
          const n_2:number=t[0];
          return GetAsync_1(Join_2(get2D_1<Var<(() => Snap<number>)>>(t[1], n_2-1|0, n_2-1|0).View));
        }, (t?) => 0).For<[number, ((Var<(() => Snap<number>)>)[])[]]>((a_1:[number, ((Var<(() => Snap<number>)>)[])[]]) => {
          const sheet_1:((Var<(() => Snap<number>)>)[])[]=a_1[1];
          get2D_1<Var<(() => Snap<number>)>>(sheet_1, 0, 0).Set(Const_3<number>(1));
          return Runner_1.Yield<[number, ((Var<(() => Snap<number>)>)[])[]]>(([a_1[0], sheet_1]as [number, ((Var<(() => Snap<number>)>)[])[]]));
        }).EqualAsync<number>((t:[number, ((Var<(() => Snap<number>)>)[])[]]) => {
          const n_2:number=t[0];
          return GetAsync_1(Join_2(get2D_1<Var<(() => Snap<number>)>>(t[1], n_2-1|0, n_2-1|0).View));
        }, (t?) => 272000).For<any>((a_1:[number, ((Var<(() => Snap<number>)>)[])[]]) => {
          globalThis.stressTest=((a_1[1])as any);
          return Runner_1.Zero<any>();
        }));
        const _32:TestBuilder=Test_1("Long chain");
        const n_1:number=1000;
        const v_1:Var<number>=_c_3.Create_1<number>(0);
        _32.Run<[number, Var<number>, (() => Snap<number>)]>(Runner_1.Yield<[number, Var<number>, (() => Snap<number>)]>(([n_1, v_1, nth_1<(() => Snap<number>)>(n_1-1|0, unfold_1<(() => Snap<number>), (() => Snap<number>)>((a_1:(() => Snap<number>)) => {
          const b:(() => Snap<number>)=Map_5<number, number>((y:number) => 1+y|0, a_1);
          return((Some_1<[(() => Snap<number>), (() => Snap<number>)]>(([b, b]as [(() => Snap<number>), (() => Snap<number>)])))as FSharpOption<[(() => Snap<number>), (() => Snap<number>)]>);
        }, v_1.View))]as [number, Var<number>, (() => Snap<number>)])).EqualAsync<number>((t:[number, Var<number>, (() => Snap<number>)]) => GetAsync_1(t[2]), (t?) => 1000).For<[number, Var<number>, (() => Snap<number>)]>((a_1:[number, Var<number>, (() => Snap<number>)]) => {
          const v_2:Var<number>=a_1[1];
          v_2.Set(1);
          return Runner_1.Yield<[number, Var<number>, (() => Snap<number>)]>(([a_1[0], v_2, a_1[2]]as [number, Var<number>, (() => Snap<number>)]));
        }).EqualAsync<number>((t:[number, Var<number>, (() => Snap<number>)]) => GetAsync_1(t[2]), (t?) => 1001));
      }};
      globalThis.QUnit.module(((s_1 as {name:string,run:((a?:void) => void)})).name);
      this.ViewTest=(s_1 as {name:string,run:((a?:void) => void)});
      const _4:TestCategoryBuilder=TestCategory_2("ListModel");
      const s_2={name:_4.name, run:() => {
        const _11:TestBuilder=Test_1("Wrap");
        const u:ListModel<number, [number, string]>=Create_3<number, [number, string]>((t:[number, string]) => t[0], ((ofArray_1([([1, "11"]as [number, string]), ([2, "22"]as [number, string])]))as IEnumerable<[number, string]>));
        const l:ListModel<number, [number, string, number]>=u.Wrap<[number, string, number]>((_12:[number, string, number]) =>([_12[0], _12[1]]as [number, string]), (_12:[number, string]) => {
          const k:number=_12[0];
          return([k, _12[1], k]as [number, string, number]);
        }, (_12, _13) =>(((_14:[number, string, number]) => {
          const f_1:number=_14[2];
          return(t:[number, string]) =>([t[0], t[1], f_1]as [number, string, number]);
        })(_12))(_13));
        _11.Run<[ListModel<number, [number, string]>, ListModel<number, [number, string, number]>, ((a:AsyncBody<FSharpList<[number, string]>>) => void), ((a:AsyncBody<FSharpList<[number, string, number]>>) => void)]>(Runner_1.Yield<[ListModel<number, [number, string]>, ListModel<number, [number, string, number]>, ((a:AsyncBody<FSharpList<[number, string]>>) => void), ((a:AsyncBody<FSharpList<[number, string, number]>>) => void)]>(([u, l, GetAsync_1<FSharpList<[number, string]>>(Map_5<IEnumerable<[number, string]>, FSharpList<[number, string]>>(ofSeq_2, u.v)), GetAsync_1<FSharpList<[number, string, number]>>(Map_5<IEnumerable<[number, string, number]>, FSharpList<[number, string, number]>>(ofSeq_2, l.v))]as [ListModel<number, [number, string]>, ListModel<number, [number, string, number]>, any, any])).EqualMsgAsync<FSharpList<[number, string, number]>>((t:[ListModel<number, [number, string]>, ListModel<number, [number, string, number]>, any, any]) => t[3], (t?) => ofArray_1([([1, "11", 1]as [number, string, number]), ([2, "22", 2]as [number, string, number])]), "initialization").For<[ListModel<number, [number, string]>, ListModel<number, [number, string, number]>, ((a:AsyncBody<FSharpList<[number, string]>>) => void), ((a:AsyncBody<FSharpList<[number, string, number]>>) => void)]>((a:[ListModel<number, [number, string]>, ListModel<number, [number, string, number]>, any, any]) => {
          const u_1:ListModel<number, [number, string]>=a[0];
          u_1.UpdateBy((a_1?) =>((Some_1<[number, string]>(([1, "111"]as [number, string])))as FSharpOption<[number, string]>), 1);
          return Runner_1.Yield<[ListModel<number, [number, string]>, ListModel<number, [number, string, number]>, ((a:AsyncBody<FSharpList<[number, string]>>) => void), ((a:AsyncBody<FSharpList<[number, string, number]>>) => void)]>(([u_1, a[1], a[2], a[3]]as [ListModel<number, [number, string]>, ListModel<number, [number, string, number]>, any, any]));
        }).EqualMsgAsync<FSharpList<[number, string, number]>>((t:[ListModel<number, [number, string]>, ListModel<number, [number, string, number]>, any, any]) => t[3], (t?) => ofArray_1([([1, "111", 1]as [number, string, number]), ([2, "22", 2]as [number, string, number])]), "update underlying item").For<[ListModel<number, [number, string]>, ListModel<number, [number, string, number]>, ((a:AsyncBody<FSharpList<[number, string]>>) => void), ((a:AsyncBody<FSharpList<[number, string, number]>>) => void)]>((a:[ListModel<number, [number, string]>, ListModel<number, [number, string, number]>, any, any]) => {
          const u_1:ListModel<number, [number, string]>=a[0];
          u_1.Append(([3, "33"]as [number, string]));
          return Runner_1.Yield<[ListModel<number, [number, string]>, ListModel<number, [number, string, number]>, ((a:AsyncBody<FSharpList<[number, string]>>) => void), ((a:AsyncBody<FSharpList<[number, string, number]>>) => void)]>(([u_1, a[1], a[2], a[3]]as [ListModel<number, [number, string]>, ListModel<number, [number, string, number]>, any, any]));
        }).EqualMsgAsync<FSharpList<[number, string, number]>>((t:[ListModel<number, [number, string]>, ListModel<number, [number, string, number]>, any, any]) => t[3], (t?) => ofArray_1([([1, "111", 1]as [number, string, number]), ([2, "22", 2]as [number, string, number]), ([3, "33", 3]as [number, string, number])]), "insert into underlying").For<[ListModel<number, [number, string]>, ListModel<number, [number, string, number]>, ((a:AsyncBody<FSharpList<[number, string]>>) => void), ((a:AsyncBody<FSharpList<[number, string, number]>>) => void)]>((a:[ListModel<number, [number, string]>, ListModel<number, [number, string, number]>, any, any]) => {
          const u_1:ListModel<number, [number, string]>=a[0];
          u_1.RemoveByKey(2);
          return Runner_1.Yield<[ListModel<number, [number, string]>, ListModel<number, [number, string, number]>, ((a:AsyncBody<FSharpList<[number, string]>>) => void), ((a:AsyncBody<FSharpList<[number, string, number]>>) => void)]>(([u_1, a[1], a[2], a[3]]as [ListModel<number, [number, string]>, ListModel<number, [number, string, number]>, any, any]));
        }).EqualMsgAsync<FSharpList<[number, string, number]>>((t:[ListModel<number, [number, string]>, ListModel<number, [number, string, number]>, any, any]) => t[3], (t?) => ofArray_1([([1, "111", 1]as [number, string, number]), ([3, "33", 3]as [number, string, number])]), "remove from underlying").For<[ListModel<number, [number, string]>, ListModel<number, [number, string, number]>, ((a:AsyncBody<FSharpList<[number, string]>>) => void), ((a:AsyncBody<FSharpList<[number, string, number]>>) => void)]>((a:[ListModel<number, [number, string]>, ListModel<number, [number, string, number]>, any, any]) => {
          const l_1:ListModel<number, [number, string, number]>=a[1];
          l_1.UpdateBy((a_1?) =>((Some_1<[number, string, number]>(([1, "1111", 1]as [number, string, number])))as FSharpOption<[number, string, number]>), 1);
          return Runner_1.Yield<[ListModel<number, [number, string]>, ListModel<number, [number, string, number]>, ((a:AsyncBody<FSharpList<[number, string]>>) => void), ((a:AsyncBody<FSharpList<[number, string, number]>>) => void)]>(([a[0], l_1, a[2], a[3]]as [ListModel<number, [number, string]>, ListModel<number, [number, string, number]>, any, any]));
        }).EqualMsgAsync<FSharpList<[number, string]>>((t:[ListModel<number, [number, string]>, ListModel<number, [number, string, number]>, any, any]) => t[2], (t?) => ofArray_1([([1, "1111"]as [number, string]), ([3, "33"]as [number, string])]), "update contextual").For<[ListModel<number, [number, string]>, ListModel<number, [number, string, number]>, ((a:AsyncBody<FSharpList<[number, string]>>) => void), ((a:AsyncBody<FSharpList<[number, string, number]>>) => void)]>((a:[ListModel<number, [number, string]>, ListModel<number, [number, string, number]>, any, any]) => {
          const l_1:ListModel<number, [number, string, number]>=a[1];
          l_1.Append(([4, "44", 4]as [number, string, number]));
          return Runner_1.Yield<[ListModel<number, [number, string]>, ListModel<number, [number, string, number]>, ((a:AsyncBody<FSharpList<[number, string]>>) => void), ((a:AsyncBody<FSharpList<[number, string, number]>>) => void)]>(([a[0], l_1, a[2], a[3]]as [ListModel<number, [number, string]>, ListModel<number, [number, string, number]>, any, any]));
        }).EqualMsgAsync<FSharpList<[number, string]>>((t:[ListModel<number, [number, string]>, ListModel<number, [number, string, number]>, any, any]) => t[2], (t?) => ofArray_1([([1, "1111"]as [number, string]), ([3, "33"]as [number, string]), ([4, "44"]as [number, string])]), "insert into contextual").For<[ListModel<number, [number, string]>, ListModel<number, [number, string, number]>, ((a:AsyncBody<FSharpList<[number, string]>>) => void), ((a:AsyncBody<FSharpList<[number, string, number]>>) => void)]>((a:[ListModel<number, [number, string]>, ListModel<number, [number, string, number]>, any, any]) => {
          const l_1:ListModel<number, [number, string, number]>=a[1];
          l_1.RemoveByKey(3);
          return Runner_1.Yield<[ListModel<number, [number, string]>, ListModel<number, [number, string, number]>, ((a:AsyncBody<FSharpList<[number, string]>>) => void), ((a:AsyncBody<FSharpList<[number, string, number]>>) => void)]>(([a[0], l_1, a[2], a[3]]as [ListModel<number, [number, string]>, ListModel<number, [number, string, number]>, any, any]));
        }).EqualMsgAsync<FSharpList<[number, string]>>((t:[ListModel<number, [number, string]>, ListModel<number, [number, string, number]>, any, any]) => t[2], (t?) => ofArray_1([([1, "1111"]as [number, string]), ([4, "44"]as [number, string])]), "remove from contextual"));
      }};
      globalThis.QUnit.module(((s_2 as {name:string,run:((a?:void) => void)})).name);
      this.ListModelTest=(s_2 as {name:string,run:((a?:void) => void)});
      const _5:TestCategoryBuilder=TestCategory_2("Serializer");
      const s_3={name:_5.name, run:() => {
        const _11:TestBuilder=Test_1("Typed");
        const s_9={Encode:(EncodeList_1(Id_2()))(), Decode:(DecodeList_1(Id_2()))()};
        _11.Run<[{Encode:((a:FSharpList<number>) => any),Decode:((a:any) => FSharpList<number>)}, FSharpList<number>]>(Runner_1.Yield<[{Encode:((a:FSharpList<number>) => any),Decode:((a:any) => FSharpList<number>)}, FSharpList<number>]>(([(s_9 as {Encode:((a:FSharpList<number>) => any),Decode:((a:any) => FSharpList<number>)}), ((s_9 as {Encode:((a:FSharpList<number>) => any),Decode:((a:any) => FSharpList<number>)})).Decode(JSON.parse(JSON.stringify(((s_9 as {Encode:((a:FSharpList<number>) => any),Decode:((a:any) => FSharpList<number>)})).Encode(ofArray_1([1, 2, 3])))))]as [{Encode:((a:FSharpList<number>) => any),Decode:((a:any) => FSharpList<number>)}, FSharpList<number>])).Equal<number>((t:[{Encode:((a:FSharpList<number>) => any),Decode:((a:any) => FSharpList<number>)}, FSharpList<number>]) => nth_1<number>(2, ((t[1])as IEnumerable<number>)), (t?) => 3));
      }};
      globalThis.QUnit.module(((s_3 as {name:string,run:((a?:void) => void)})).name);
      this.SerializerTest=(s_3 as {name:string,run:((a?:void) => void)});
      const _6:TestCategoryBuilder=TestCategory_2("Elt");
      const s_4={name:_6.name, run:() => {
        const _11:TestBuilder=Test_1("Children template updates after moving out of its wrapper");
        LoadLocalTemplates_1("local");
        const value:Var<string>=_c_3.Create_1<string>("first");
        const host:Element=globalThis.document.createElement("div");
        globalThis.document.body.appendChild((host as Node));
        const child=Doc.BindView<string>(((((value_1:string) =>((Doc.Element("div", [], [Doc.TextNode(value_1)]))as Doc))as any)as ((a:string) => Doc)), value.View);
        const _12=NamedTemplate_1("local", ((Some_1<string>("movedfragment"))as FSharpOption<string>), [((new Elt("child", ((child as any)as Doc)))as TemplateHole)]);
        LoadLocalTemplates_1("");
        Doc.Run(host, ((((_12 as any)as Doc)as any)as Doc));
        const f_1=() => {
          const f_2=() =>(((Return_1<string>(host.textContent))as any)as ((a:AsyncBody<string>) => void));
          return(((Bind_2<any, any>((((((Sleep_1(50))as any)as ((a:AsyncBody<void>) => void))as any)as ((a:AsyncBody<any>) => void)), (_13, _14) =>((((f_2 as any)as ((a:any) => ((a:AsyncBody<any>) => void))))(_13))(_14)))as any)as ((a:AsyncBody<string>) => void));
        };
        _11.Run<any>(Runner_1.Yield<[Var<string>, Element, Doc, ((a:AsyncBody<string>) => void)]>(([value, host, ((child as any)as Doc), (((Delay_1<any>((_13, _14) =>((((f_1 as any)as ((a?:void) => ((a:AsyncBody<any>) => void))))(_13))(_14)))as any)as ((a:AsyncBody<string>) => void))]as [Var<string>, Element, Doc, any])).EqualMsgAsync<string>((t:[Var<string>, Element, Doc, any]) => t[3], (t?) =>"beforefirstafter", "initial fragment contents").For<[Var<string>, Element, Doc, ((a:AsyncBody<string>) => void)]>((a:[Var<string>, Element, Doc, any]) => {
          const value_1:Var<string>=a[0];
          value_1.Set("second");
          return Runner_1.Yield<[Var<string>, Element, Doc, ((a:AsyncBody<string>) => void)]>(([value_1, a[1], a[2], a[3]]as [Var<string>, Element, Doc, any]));
        }).EqualMsgAsync<string>((t:[Var<string>, Element, Doc, any]) => t[3], (t?) =>"beforesecondafter", "updated fragment contents and order").For<any>((a:[Var<string>, Element, Doc, any]) => {
          const host_1:Element=a[1];
          host_1.parentNode.removeChild((host_1 as Node));
          return Runner_1.Zero<any>();
        }));
        Test_1("Class").Run<Elt_1>(Runner_1.Yield<Elt_1>(Doc.Element("div", [Attr_1.Create("class", "overridden1"), Class_1("overridden2"), Attr_1.Create("class", "base1 base2"), Class_1("extra1"), Class_1("extra2 extra3")], [])).IsFalseMsg((elt:Elt_1) =>(((elt as any)as Elt_1)).HasClass("overridden1"), "overridden1").IsFalseMsg((elt:Elt_1) =>(((elt as any)as Elt_1)).HasClass("overridden2"), "overridden2").IsTrueMsg((elt:Elt_1) =>(((elt as any)as Elt_1)).HasClass("base1"), "base1").IsTrueMsg((elt:Elt_1) =>(((elt as any)as Elt_1)).HasClass("base2"), "base2").IsTrueMsg((elt:Elt_1) =>(((elt as any)as Elt_1)).HasClass("extra1"), "extra1").IsTrueMsg((elt:Elt_1) =>(((elt as any)as Elt_1)).HasClass("extra2"), "extra2").IsTrueMsg((elt:Elt_1) =>(((elt as any)as Elt_1)).HasClass("extra3"), "extra3").EqualMsg<string>((elt:Elt_1) => elt.elt.className, (elt?) =>"base1 base2 extra1 extra2 extra3", "full initial").For<Elt_1>((a:Elt_1) => {
          AddClass_1((((a as any)as Elt_1)).elt, "extra4");
          return Runner_1.Yield<Elt_1>(a);
        }).IsTrueMsg((elt:Elt_1) =>(((elt as any)as Elt_1)).HasClass("extra4"), "extra4").EqualMsg<string>((elt:Elt_1) => elt.elt.className, (elt?) =>"base1 base2 extra1 extra2 extra3 extra4", "after AddClass").For<Elt_1>((a:Elt_1) => {
          AddClass_1((((a as any)as Elt_1)).elt, "extra4");
          return Runner_1.Yield<Elt_1>(a);
        }).EqualMsg<string>((elt:Elt_1) => elt.elt.className, (elt?) =>"base1 base2 extra1 extra2 extra3 extra4", "after double AddClass").For<Elt_1>((a:Elt_1) => {
          RemoveClass_1((((a as any)as Elt_1)).elt, "extra1");
          return Runner_1.Yield<Elt_1>(a);
        }).IsFalseMsg((elt:Elt_1) =>(((elt as any)as Elt_1)).HasClass("extra1"), "remove extra1").EqualMsg<string>((elt:Elt_1) => elt.elt.className, (elt?) =>"base1 base2 extra2 extra3 extra4", "after remove extra1").For<Elt_1>((a:Elt_1) => {
          RemoveClass_1((((a as any)as Elt_1)).elt, "extra4");
          return Runner_1.Yield<Elt_1>(a);
        }).IsFalseMsg((elt:Elt_1) =>(((elt as any)as Elt_1)).HasClass("extra4"), "remove extra4").EqualMsg<string>((elt:Elt_1) => elt.elt.className, (elt?) =>"base1 base2 extra2 extra3", "after remove extra4").For<Elt_1>((a:Elt_1) => {
          RemoveClass_1((((a as any)as Elt_1)).elt, "base1");
          return Runner_1.Yield<Elt_1>(a);
        }).IsFalseMsg((elt:Elt_1) =>(((elt as any)as Elt_1)).HasClass("base1"), "remove base1").EqualMsg<string>((elt:Elt_1) => elt.elt.className, (elt?) =>"base2 extra2 extra3", "after remove base1").For<Elt_1>((a?) => Runner_1.Yield<Elt_1>(Doc.Element("div", [Attr_1.Create("class", "cls1 cls2 cls2 cls3 cls3")], []))).EqualMsg<string>((elt:Elt_1) => elt.elt.className, (elt?) =>"cls1 cls2 cls2 cls3 cls3", "initial with duplicate").For<Elt_1>((a:Elt_1) => {
          RemoveClass_1((((a as any)as Elt_1)).elt, "cls2");
          return Runner_1.Yield<Elt_1>(a);
        }).EqualMsg<string>((elt:Elt_1) => elt.elt.className, (elt?) =>"cls1 cls3 cls3", "remove duplicate").For<Elt_1>((a:Elt_1) => {
          RemoveClass_1((((a as any)as Elt_1)).elt, "cls3");
          return Runner_1.Yield<Elt_1>(a);
        }).EqualMsg<string>((elt:Elt_1) => elt.elt.className, (elt?) =>"cls1", "remove duplicate in final position"));
      }};
      globalThis.QUnit.module(((s_4 as {name:string,run:((a?:void) => void)})).name);
      this.EltTest=(s_4 as {name:string,run:((a?:void) => void)});
      const _7:TestCategoryBuilder=TestCategory_2("Input controls");
      const s_5={name:_7.name, run:() => {
        const _11:TestBuilder=Test_1("Text");
        const rv:Var<string>=_c_3.Create_1<string>("initial");
        const inp=Doc.Input([], rv);
        _11.Run<any>(Runner_1.Yield<[Var<string>, Elt_1, Element]>(([rv, ((inp as any)as Elt_1), mount_1((((inp as any)as Elt_1)as Doc))]as [Var<string>, Elt_1, Element])).EqualMsgAsync<string>((t:[Var<string>, Elt_1, Element]) => {
          const inp_5:Elt_1=t[1];
          return afterUpdate_1<string>(() =>(((inp_5 as any)as Elt_1)).GetValue());
        }, (t?) =>"initial", "initial value rendered").For<[Var<string>, Elt_1, Element]>((a:[Var<string>, Elt_1, Element]) => {
          const rv_10:Var<string>=a[0];
          rv_10.Set("set from var");
          return Runner_1.Yield<[Var<string>, Elt_1, Element]>(([rv_10, a[1], a[2]]as [Var<string>, Elt_1, Element]));
        }).EqualMsgAsync<string>((t:[Var<string>, Elt_1, Element]) => {
          const inp_5:Elt_1=t[1];
          return afterUpdate_1<string>(() =>(((inp_5 as any)as Elt_1)).GetValue());
        }, (t?) =>"set from var", "var change updates input").For<[Var<string>, Elt_1, Element]>((a:[Var<string>, Elt_1, Element]) => {
          const inp_5:Elt_1=a[1];
          (((inp_5 as any)as Elt_1)).SetValue("typed");
          trigger_1(inp_5.elt, "input");
          return Runner_1.Yield<[Var<string>, Elt_1, Element]>(([a[0], inp_5, a[2]]as [Var<string>, Elt_1, Element]));
        }).EqualMsg<string>((t:[Var<string>, Elt_1, Element]) => t[0].Get(), (t?) =>"typed", "input event updates var").For<any>((a:[Var<string>, Elt_1, Element]) => {
          unmount_1(a[2]);
          return Runner_1.Zero<any>();
        }));
        const _12:TestBuilder=Test_1("TextArea");
        const rv_1:Var<string>=_c_3.Create_1<string>("initial");
        const inp_1=Doc.InputArea([], rv_1);
        _12.Run<any>(Runner_1.Yield<[Var<string>, Elt_1, Element]>(([rv_1, ((inp_1 as any)as Elt_1), mount_1((((inp_1 as any)as Elt_1)as Doc))]as [Var<string>, Elt_1, Element])).EqualMsgAsync<string>((t:[Var<string>, Elt_1, Element]) => {
          const inp_5:Elt_1=t[1];
          return afterUpdate_1<string>(() =>(((inp_5 as any)as Elt_1)).GetValue());
        }, (t?) =>"initial", "initial value rendered").For<[Var<string>, Elt_1, Element]>((a:[Var<string>, Elt_1, Element]) => {
          const inp_5:Elt_1=a[1];
          (((inp_5 as any)as Elt_1)).SetValue("line1\nline2");
          trigger_1(inp_5.elt, "change");
          return Runner_1.Yield<[Var<string>, Elt_1, Element]>(([a[0], inp_5, a[2]]as [Var<string>, Elt_1, Element]));
        }).EqualMsg<string>((t:[Var<string>, Elt_1, Element]) => t[0].Get(), (t?) =>"line1\nline2", "change event updates var").For<any>((a:[Var<string>, Elt_1, Element]) => {
          unmount_1(a[2]);
          return Runner_1.Zero<any>();
        }));
        const _13:TestBuilder=Test_1("Int");
        const rv_2:Var<CheckedInput<number>>=_c_3.Create_1<CheckedInput<number>>(CheckedInput_1.Make<number>(42));
        const inp_2=Doc.IntInput([], rv_2);
        _13.Run<any>(Runner_1.Yield<[Var<CheckedInput<number>>, Elt_1, Element]>(([rv_2, ((inp_2 as any)as Elt_1), mount_1((((inp_2 as any)as Elt_1)as Doc))]as [Var<CheckedInput<number>>, Elt_1, Element])).EqualMsgAsync<string>((t:[Var<CheckedInput<number>>, Elt_1, Element]) => {
          const inp_5:Elt_1=t[1];
          return afterUpdate_1<string>(() =>(((inp_5 as any)as Elt_1)).GetValue());
        }, (t?) =>"42", "initial value rendered").For<[Var<CheckedInput<number>>, Elt_1, Element]>((a:[Var<CheckedInput<number>>, Elt_1, Element]) => {
          const inp_5:Elt_1=a[1];
          (((inp_5 as any)as Elt_1)).SetValue("17");
          trigger_1(inp_5.elt, "input");
          return Runner_1.Yield<[Var<CheckedInput<number>>, Elt_1, Element]>(([a[0], inp_5, a[2]]as [Var<CheckedInput<number>>, Elt_1, Element]));
        }).EqualMsg<CheckedInput<number>>((t:[Var<CheckedInput<number>>, Elt_1, Element]) => t[0].Get(), (t?) =>((CheckedInput_1.Valid<number>(17, "17"))as CheckedInput<number>), "valid number parsed").For<[Var<CheckedInput<number>>, Elt_1, Element]>((a:[Var<CheckedInput<number>>, Elt_1, Element]) => {
          const inp_5:Elt_1=a[1];
          (((inp_5 as any)as Elt_1)).SetValue("");
          trigger_1(inp_5.elt, "input");
          return Runner_1.Yield<[Var<CheckedInput<number>>, Elt_1, Element]>(([a[0], inp_5, a[2]]as [Var<CheckedInput<number>>, Elt_1, Element]));
        }).EqualMsg<CheckedInput<number>>((t:[Var<CheckedInput<number>>, Elt_1, Element]) => t[0].Get(), (t?) =>((CheckedInput_1.Blank<number>(""))as CheckedInput<number>), "blank input").For<[Var<CheckedInput<number>>, Elt_1, Element]>((a:[Var<CheckedInput<number>>, Elt_1, Element]) => {
          const rv_10:Var<CheckedInput<number>>=a[0];
          rv_10.Set(CheckedInput_1.Make<number>(5));
          return Runner_1.Yield<[Var<CheckedInput<number>>, Elt_1, Element]>(([rv_10, a[1], a[2]]as [Var<CheckedInput<number>>, Elt_1, Element]));
        }).EqualMsgAsync<string>((t:[Var<CheckedInput<number>>, Elt_1, Element]) => {
          const inp_5:Elt_1=t[1];
          return afterUpdate_1<string>(() =>(((inp_5 as any)as Elt_1)).GetValue());
        }, (t?) =>"5", "var change updates input").For<any>((a:[Var<CheckedInput<number>>, Elt_1, Element]) => {
          unmount_1(a[2]);
          return Runner_1.Zero<any>();
        }));
        const _14:TestBuilder=Test_1("Range");
        const rv_3:Var<number>=_c_3.Create_1<number>(10);
        const inp_3=Doc.RangeInput([], rv_3);
        _14.Run<any>(Runner_1.Yield<[Var<number>, Elt_1, Element]>(([rv_3, ((inp_3 as any)as Elt_1), mount_1((((inp_3 as any)as Elt_1)as Doc))]as [Var<number>, Elt_1, Element])).EqualMsgAsync<string>((t:[Var<number>, Elt_1, Element]) => {
          const inp_5:Elt_1=t[1];
          return afterUpdate_1<string>(() =>(((inp_5 as any)as Elt_1)).GetValue());
        }, (t?) =>"10", "initial value rendered").For<[Var<number>, Elt_1, Element]>((a:[Var<number>, Elt_1, Element]) => {
          const inp_5:Elt_1=a[1];
          (((inp_5 as any)as Elt_1)).SetValue("30");
          trigger_1(inp_5.elt, "input");
          return Runner_1.Yield<[Var<number>, Elt_1, Element]>(([a[0], inp_5, a[2]]as [Var<number>, Elt_1, Element]));
        }).EqualMsg<number>((t:[Var<number>, Elt_1, Element]) => t[0].Get(), (t?) => 30, "input event updates var").For<any>((a:[Var<number>, Elt_1, Element]) => {
          unmount_1(a[2]);
          return Runner_1.Zero<any>();
        }));
        const _15:TestBuilder=Test_1("CheckBox");
        const rv_4:Var<boolean>=_c_3.Create_1<boolean>(false);
        const chk=Doc.CheckBox([], rv_4);
        _15.Run<any>(Runner_1.Yield<[Var<boolean>, Elt_1, Element]>(([rv_4, ((chk as any)as Elt_1), mount_1((((chk as any)as Elt_1)as Doc))]as [Var<boolean>, Elt_1, Element])).EqualMsgAsync<boolean>((t:[Var<boolean>, Elt_1, Element]) => {
          const chk_1:Elt_1=t[1];
          return afterUpdate_1<boolean>(() => isChecked_1(chk_1.elt));
        }, (t?) => false, "initially unchecked").For<[Var<boolean>, Elt_1, Element]>((a:[Var<boolean>, Elt_1, Element]) => {
          const chk_1:Elt_1=a[1];
          (((chk_1.elt)as HTMLElement)).click();
          return Runner_1.Yield<[Var<boolean>, Elt_1, Element]>(([a[0], chk_1, a[2]]as [Var<boolean>, Elt_1, Element]));
        }).EqualMsg<boolean>((t:[Var<boolean>, Elt_1, Element]) => t[0].Get(), (t?) => true, "click updates var").For<[Var<boolean>, Elt_1, Element]>((a:[Var<boolean>, Elt_1, Element]) => {
          const rv_10:Var<boolean>=a[0];
          rv_10.Set(false);
          return Runner_1.Yield<[Var<boolean>, Elt_1, Element]>(([rv_10, a[1], a[2]]as [Var<boolean>, Elt_1, Element]));
        }).EqualMsgAsync<boolean>((t:[Var<boolean>, Elt_1, Element]) => {
          const chk_1:Elt_1=t[1];
          return afterUpdate_1<boolean>(() => isChecked_1(chk_1.elt));
        }, (t?) => false, "var change updates checkbox").For<any>((a:[Var<boolean>, Elt_1, Element]) => {
          unmount_1(a[2]);
          return Runner_1.Zero<any>();
        }));
        const _16:TestBuilder=Test_1("CheckBoxGroup");
        const rv_5:Var<FSharpList<number>>=_c_3.Create_1<FSharpList<number>>(ofArray_1([2]));
        const l=FSharpList_1.Cons<Elt_1>(void 0, void 0);
        let last=(l as FSharpList<Elt_1>);
        for(const i of Iter_2(range_1<number>(1, 3))){
          const c=((FSharpList_1.Cons<Elt_1>((((Doc.CheckBoxGroup<number>([], i, rv_5))as any)as Elt_1), void 0))as FSharpList<Elt_1>);
          last.$1=c;
          last=c;
        }
        last.$1=FSharpList_1.Empty;
        const boxes:FSharpList<Elt_1>=((l as FSharpList<Elt_1>)).$1;
        _16.Run<any>(Runner_1.Yield<[Var<FSharpList<number>>, FSharpList<Elt_1>, Element, ((a?:void) => FSharpList<boolean>)]>(([rv_5, boxes, mount_1(Doc.Concat(((map_3<Elt_1, Doc>((b:Elt_1) =>(b as Doc), boxes))as IEnumerable<Doc>))), () => map_3<Elt_1, boolean>((b:Elt_1) => isChecked_1(b.elt), boxes)]as [Var<FSharpList<number>>, FSharpList<Elt_1>, Element, ((a?:void) => FSharpList<boolean>)])).EqualMsgAsync<FSharpList<boolean>>((t:[Var<FSharpList<number>>, FSharpList<Elt_1>, Element, ((a?:void) => FSharpList<boolean>)]) => afterUpdate_1<FSharpList<boolean>>(t[3]), (t?) => ofArray_1([false, true, false]), "initial state").For<[Var<FSharpList<number>>, FSharpList<Elt_1>, Element, ((a?:void) => FSharpList<boolean>)]>((a:[Var<FSharpList<number>>, FSharpList<Elt_1>, Element, ((a?:void) => FSharpList<boolean>)]) => {
          const boxes_1:FSharpList<Elt_1>=a[1];
          (((boxes_1.get_Item(0).elt)as HTMLElement)).click();
          return Runner_1.Yield<[Var<FSharpList<number>>, FSharpList<Elt_1>, Element, ((a?:void) => FSharpList<boolean>)]>(([a[0], boxes_1, a[2], a[3]]as [Var<FSharpList<number>>, FSharpList<Elt_1>, Element, ((a?:void) => FSharpList<boolean>)]));
        }).EqualMsg<FSharpList<number>>((t:[Var<FSharpList<number>>, FSharpList<Elt_1>, Element, ((a?:void) => FSharpList<boolean>)]) => sort_1<number>(t[0].Get()), (t?) => ofArray_1([1, 2]), "checking adds to list").For<[Var<FSharpList<number>>, FSharpList<Elt_1>, Element, ((a?:void) => FSharpList<boolean>)]>((a:[Var<FSharpList<number>>, FSharpList<Elt_1>, Element, ((a?:void) => FSharpList<boolean>)]) => {
          const boxes_1:FSharpList<Elt_1>=a[1];
          (((boxes_1.get_Item(1).elt)as HTMLElement)).click();
          return Runner_1.Yield<[Var<FSharpList<number>>, FSharpList<Elt_1>, Element, ((a?:void) => FSharpList<boolean>)]>(([a[0], boxes_1, a[2], a[3]]as [Var<FSharpList<number>>, FSharpList<Elt_1>, Element, ((a?:void) => FSharpList<boolean>)]));
        }).EqualMsg<FSharpList<number>>((t:[Var<FSharpList<number>>, FSharpList<Elt_1>, Element, ((a?:void) => FSharpList<boolean>)]) => t[0].Get(), (t?) => ofArray_1([1]), "unchecking removes from list").For<[Var<FSharpList<number>>, FSharpList<Elt_1>, Element, ((a?:void) => FSharpList<boolean>)]>((a:[Var<FSharpList<number>>, FSharpList<Elt_1>, Element, ((a?:void) => FSharpList<boolean>)]) => {
          const rv_10:Var<FSharpList<number>>=a[0];
          rv_10.Set(ofArray_1([3]));
          return Runner_1.Yield<[Var<FSharpList<number>>, FSharpList<Elt_1>, Element, ((a?:void) => FSharpList<boolean>)]>(([rv_10, a[1], a[2], a[3]]as [Var<FSharpList<number>>, FSharpList<Elt_1>, Element, ((a?:void) => FSharpList<boolean>)]));
        }).EqualMsgAsync<FSharpList<boolean>>((t:[Var<FSharpList<number>>, FSharpList<Elt_1>, Element, ((a?:void) => FSharpList<boolean>)]) => afterUpdate_1<FSharpList<boolean>>(t[3]), (t?) => ofArray_1([false, false, true]), "var change updates boxes").For<any>((a:[Var<FSharpList<number>>, FSharpList<Elt_1>, Element, ((a?:void) => FSharpList<boolean>)]) => {
          unmount_1(a[2]);
          return Runner_1.Zero<any>();
        }));
        const _17:TestBuilder=Test_1("Radio");
        const rv_6:Var<number>=_c_3.Create_1<number>(1);
        const l_1=FSharpList_1.Cons<Elt_1>(void 0, void 0);
        let last_1=(l_1 as FSharpList<Elt_1>);
        for(const i_1 of Iter_2(range_1<number>(1, 3))){
          const c_1=((FSharpList_1.Cons<Elt_1>((((Doc.Radio<number>([], i_1, rv_6))as any)as Elt_1), void 0))as FSharpList<Elt_1>);
          last_1.$1=c_1;
          last_1=c_1;
        }
        last_1.$1=FSharpList_1.Empty;
        const radios:FSharpList<Elt_1>=((l_1 as FSharpList<Elt_1>)).$1;
        _17.Run<any>(Runner_1.Yield<[Var<number>, FSharpList<Elt_1>, Element, ((a?:void) => FSharpList<boolean>)]>(([rv_6, radios, mount_1(Doc.Concat(((map_3<Elt_1, Doc>((r:Elt_1) =>(r as Doc), radios))as IEnumerable<Doc>))), () => map_3<Elt_1, boolean>((r:Elt_1) => isChecked_1(r.elt), radios)]as [Var<number>, FSharpList<Elt_1>, Element, ((a?:void) => FSharpList<boolean>)])).EqualMsgAsync<FSharpList<boolean>>((t:[Var<number>, FSharpList<Elt_1>, Element, ((a?:void) => FSharpList<boolean>)]) => afterUpdate_1<FSharpList<boolean>>(t[3]), (t?) => ofArray_1([true, false, false]), "initial state").For<[Var<number>, FSharpList<Elt_1>, Element, ((a?:void) => FSharpList<boolean>)]>((a:[Var<number>, FSharpList<Elt_1>, Element, ((a?:void) => FSharpList<boolean>)]) => {
          const radios_1:FSharpList<Elt_1>=a[1];
          (((radios_1.get_Item(1).elt)as HTMLElement)).click();
          return Runner_1.Yield<[Var<number>, FSharpList<Elt_1>, Element, ((a?:void) => FSharpList<boolean>)]>(([a[0], radios_1, a[2], a[3]]as [Var<number>, FSharpList<Elt_1>, Element, ((a?:void) => FSharpList<boolean>)]));
        }).EqualMsg<number>((t:[Var<number>, FSharpList<Elt_1>, Element, ((a?:void) => FSharpList<boolean>)]) => t[0].Get(), (t?) => 2, "click updates var").For<[Var<number>, FSharpList<Elt_1>, Element, ((a?:void) => FSharpList<boolean>)]>((a:[Var<number>, FSharpList<Elt_1>, Element, ((a?:void) => FSharpList<boolean>)]) => {
          const rv_10:Var<number>=a[0];
          rv_10.Set(3);
          return Runner_1.Yield<[Var<number>, FSharpList<Elt_1>, Element, ((a?:void) => FSharpList<boolean>)]>(([rv_10, a[1], a[2], a[3]]as [Var<number>, FSharpList<Elt_1>, Element, ((a?:void) => FSharpList<boolean>)]));
        }).EqualMsgAsync<FSharpList<boolean>>((t:[Var<number>, FSharpList<Elt_1>, Element, ((a?:void) => FSharpList<boolean>)]) => afterUpdate_1<FSharpList<boolean>>(t[3]), (t?) => ofArray_1([false, false, true]), "var change updates radios").For<any>((a:[Var<number>, FSharpList<Elt_1>, Element, ((a?:void) => FSharpList<boolean>)]) => {
          unmount_1(a[2]);
          return Runner_1.Zero<any>();
        }));
        const _18:TestBuilder=Test_1("Select");
        const rv_7:Var<SelectMultipleExample>=_c_3.Create_1<SelectMultipleExample>(B_1);
        const sel=Doc.Select<SelectMultipleExample>([], toStr_1, ofArray_1([A_1, B_1, C_1]), rv_7);
        _18.Run<any>(Runner_1.Yield<[Var<SelectMultipleExample>, Elt_1, Element]>(([rv_7, ((sel as any)as Elt_1), mount_1((((sel as any)as Elt_1)as Doc))]as [Var<SelectMultipleExample>, Elt_1, Element])).EqualMsgAsync<FSharpList<number>>((t:[Var<SelectMultipleExample>, Elt_1, Element]) => {
          const sel_1:Elt_1=t[1];
          return afterUpdate_1<FSharpList<number>>(() => selectedIndices_1(sel_1.elt));
        }, (t?) => ofArray_1([1]), "initial selection").For<[Var<SelectMultipleExample>, Elt_1, Element]>((a:[Var<SelectMultipleExample>, Elt_1, Element]) => {
          const sel_1:Elt_1=a[1];
          (((sel_1.elt)as any)).selectedIndex=(2 as any);
          trigger_1(sel_1.elt, "change");
          return Runner_1.Yield<[Var<SelectMultipleExample>, Elt_1, Element]>(([a[0], sel_1, a[2]]as [Var<SelectMultipleExample>, Elt_1, Element]));
        }).EqualMsg<SelectMultipleExample>((t:[Var<SelectMultipleExample>, Elt_1, Element]) => t[0].Get(), (t?) => C_1, "change event updates var").For<[Var<SelectMultipleExample>, Elt_1, Element]>((a:[Var<SelectMultipleExample>, Elt_1, Element]) => {
          const rv_10:Var<SelectMultipleExample>=a[0];
          rv_10.Set(A_1);
          return Runner_1.Yield<[Var<SelectMultipleExample>, Elt_1, Element]>(([rv_10, a[1], a[2]]as [Var<SelectMultipleExample>, Elt_1, Element]));
        }).EqualMsgAsync<FSharpList<number>>((t:[Var<SelectMultipleExample>, Elt_1, Element]) => {
          const sel_1:Elt_1=t[1];
          return afterUpdate_1<FSharpList<number>>(() => selectedIndices_1(sel_1.elt));
        }, (t?) => ofArray_1([0]), "var change updates selection").For<any>((a:[Var<SelectMultipleExample>, Elt_1, Element]) => {
          unmount_1(a[2]);
          return Runner_1.Zero<any>();
        }));
        const _19:TestBuilder=Test_1("SelectMultiple");
        const rv_8:Var<FSharpList<SelectMultipleExample>>=_c_3.Create_1<FSharpList<SelectMultipleExample>>(ofArray_1([B_1]));
        const host:Element=mount_1((((Doc.SelectMultiple<SelectMultipleExample>([], toStr_1, ofArray_1([A_1, B_1, C_1]), rv_8))as any)as Doc));
        _19.Run<any>(Runner_1.Yield<[Var<FSharpList<SelectMultipleExample>>, Element, Element]>(([rv_8, host, host.querySelector("select")]as [Var<FSharpList<SelectMultipleExample>>, Element, Element])).EqualMsgAsync<FSharpList<number>>((t:[Var<FSharpList<SelectMultipleExample>>, Element, Element]) => {
          const sel_1:Element=t[2];
          return afterUpdate_1<FSharpList<number>>(() => selectedIndices_1(sel_1));
        }, (t?) => ofArray_1([1]), "initial selection").For<[Var<FSharpList<SelectMultipleExample>>, Element, Element]>((a:[Var<FSharpList<SelectMultipleExample>>, Element, Element]) => {
          const sel_1:Element=a[2];
          ((((sel_1.querySelectorAll("option"))[0])as any)).selected=(true as any);
          trigger_1(sel_1, "change");
          return Runner_1.Yield<[Var<FSharpList<SelectMultipleExample>>, Element, Element]>(([a[0], a[1], sel_1]as [Var<FSharpList<SelectMultipleExample>>, Element, Element]));
        }).EqualMsg<FSharpList<SelectMultipleExample>>((t:[Var<FSharpList<SelectMultipleExample>>, Element, Element]) => t[0].Get(), (t?) => ofArray_1([A_1, B_1]), "change event updates var").For<[Var<FSharpList<SelectMultipleExample>>, Element, Element]>((a:[Var<FSharpList<SelectMultipleExample>>, Element, Element]) => {
          const rv_10:Var<FSharpList<SelectMultipleExample>>=a[0];
          rv_10.Set(ofArray_1([C_1]));
          return Runner_1.Yield<[Var<FSharpList<SelectMultipleExample>>, Element, Element]>(([rv_10, a[1], a[2]]as [Var<FSharpList<SelectMultipleExample>>, Element, Element]));
        }).EqualMsgAsync<FSharpList<number>>((t:[Var<FSharpList<SelectMultipleExample>>, Element, Element]) => {
          const sel_1:Element=t[2];
          return afterUpdate_1<FSharpList<number>>(() => selectedIndices_1(sel_1));
        }, (t?) => ofArray_1([2]), "var change updates selection").For<any>((a:[Var<FSharpList<SelectMultipleExample>>, Element, Element]) => {
          unmount_1(a[1]);
          return Runner_1.Zero<any>();
        }));
        const _20:TestBuilder=Test_1("Text bound to LensAuto");
        const rv_9:Var<Rec>=_c_3.Create_1<Rec>(New_15("red", New_16("green", "test")));
        const inp_4=Doc.Input([], _c_3.Lens<Rec, string>(rv_9, (v_1:Rec) => v_1.y.z, (_21, _22) => New_15(_21.x, New_16(_22, _21.y.t))));
        _20.Run<any>(Runner_1.Yield<[Var<Rec>, Elt_1, Element]>(([rv_9, ((inp_4 as any)as Elt_1), mount_1((((inp_4 as any)as Elt_1)as Doc))]as [Var<Rec>, Elt_1, Element])).EqualMsgAsync<string>((t:[Var<Rec>, Elt_1, Element]) => {
          const inp_5:Elt_1=t[1];
          return afterUpdate_1<string>(() =>(((inp_5 as any)as Elt_1)).GetValue());
        }, (t?) =>"green", "initial value rendered").For<[Var<Rec>, Elt_1, Element]>((a:[Var<Rec>, Elt_1, Element]) => {
          const inp_5:Elt_1=a[1];
          (((inp_5 as any)as Elt_1)).SetValue("blue");
          trigger_1(inp_5.elt, "input");
          return Runner_1.Yield<[Var<Rec>, Elt_1, Element]>(([a[0], inp_5, a[2]]as [Var<Rec>, Elt_1, Element]));
        }).EqualMsg<Rec>((t:[Var<Rec>, Elt_1, Element]) => t[0].Get(), (t?) => New_15("red", New_16("blue", "test")), "input updates nested field").For<any>((a:[Var<Rec>, Elt_1, Element]) => {
          unmount_1(a[2]);
          return Runner_1.Zero<any>();
        }));
      }};
      globalThis.QUnit.module(((s_5 as {name:string,run:((a?:void) => void)})).name);
      this.InputTest=(s_5 as {name:string,run:((a?:void) => void)});
      const _8:TestCategoryBuilder=TestCategory_2("Reactive attributes");
      const s_6={name:_8.name, run:() => {
        const _11:TestBuilder=Test_1("ClassPred with V");
        const rv:Var<boolean>=_c_3.Create_1<boolean>(true);
        const el:Elt_1=Doc.Element("div", [DynamicClassPred_1("is-green", rv.View)], []);
        _11.Run<any>(Runner_1.Yield<[Var<boolean>, Elt_1, Element]>(([rv, el, mount_1((el as Doc))]as [Var<boolean>, Elt_1, Element])).EqualMsgAsync<boolean>((t:[Var<boolean>, Elt_1, Element]) => {
          const el_6:Elt_1=t[1];
          return afterUpdate_1<boolean>(() =>(((el_6 as any)as Elt_1)).HasClass("is-green"));
        }, (t?) => true, "class set").For<[Var<boolean>, Elt_1, Element]>((a:[Var<boolean>, Elt_1, Element]) => {
          const rv_6:Var<boolean>=a[0];
          rv_6.Set(false);
          return Runner_1.Yield<[Var<boolean>, Elt_1, Element]>(([rv_6, a[1], a[2]]as [Var<boolean>, Elt_1, Element]));
        }).EqualMsgAsync<boolean>((t:[Var<boolean>, Elt_1, Element]) => {
          const el_6:Elt_1=t[1];
          return afterUpdate_1<boolean>(() =>(((el_6 as any)as Elt_1)).HasClass("is-green"));
        }, (t?) => false, "class removed").For<any>((a:[Var<boolean>, Elt_1, Element]) => {
          unmount_1(a[2]);
          return Runner_1.Zero<any>();
        }));
        const _12:TestBuilder=Test_1("ClassPred and Prop with an expression of V");
        const rv_1:Var<number>=_c_3.Create_1<number>(1);
        const el_1:Elt_1=Doc.Element("input", [DynamicClassPred_1("is-one", Map_5<number, boolean>((_18) => _18===1, rv_1.View)), DynamicProp_1<boolean>("disabled", Map_5<number, boolean>((_18) => _18===2, rv_1.View))], []);
        _12.Run<any>(Runner_1.Yield<[Var<number>, Elt_1, Element]>(([rv_1, el_1, mount_1((el_1 as Doc))]as [Var<number>, Elt_1, Element])).EqualMsgAsync<[boolean, boolean]>((t:[Var<number>, Elt_1, Element]) => {
          const el_6:Elt_1=t[1];
          return afterUpdate_1<[boolean, boolean]>(() =>([(((el_6 as any)as Elt_1)).HasClass("is-one"), (((el_6.elt)as any)).disabled]as [boolean, boolean]));
        }, (t?) =>([true, false]as [boolean, boolean]), "initial").For<[Var<number>, Elt_1, Element]>((a:[Var<number>, Elt_1, Element]) => {
          const rv_6:Var<number>=a[0];
          rv_6.Set(2);
          return Runner_1.Yield<[Var<number>, Elt_1, Element]>(([rv_6, a[1], a[2]]as [Var<number>, Elt_1, Element]));
        }).EqualMsgAsync<[boolean, boolean]>((t:[Var<number>, Elt_1, Element]) => {
          const el_6:Elt_1=t[1];
          return afterUpdate_1<[boolean, boolean]>(() =>([(((el_6 as any)as Elt_1)).HasClass("is-one"), (((el_6.elt)as any)).disabled]as [boolean, boolean]));
        }, (t?) =>([false, true]as [boolean, boolean]), "after var change").For<any>((a:[Var<number>, Elt_1, Element]) => {
          unmount_1(a[2]);
          return Runner_1.Zero<any>();
        }));
        const _13:TestBuilder=Test_1("Style with V");
        const rv_2:Var<string>=_c_3.Create_1<string>("red");
        const el_2:Elt_1=Doc.Element("div", [DynamicStyle_1("color", rv_2.View)], []);
        _13.Run<any>(Runner_1.Yield<[Var<string>, Elt_1, Element]>(([rv_2, el_2, mount_1((el_2 as Doc))]as [Var<string>, Elt_1, Element])).EqualMsgAsync<string>((t:[Var<string>, Elt_1, Element]) => {
          const el_6:Elt_1=t[1];
          return afterUpdate_1<string>(() =>(((el_6.elt)as any)).style.color);
        }, (t?) =>"red", "initial style").For<[Var<string>, Elt_1, Element]>((a:[Var<string>, Elt_1, Element]) => {
          const rv_6:Var<string>=a[0];
          rv_6.Set("green");
          return Runner_1.Yield<[Var<string>, Elt_1, Element]>(([rv_6, a[1], a[2]]as [Var<string>, Elt_1, Element]));
        }).EqualMsgAsync<string>((t:[Var<string>, Elt_1, Element]) => {
          const el_6:Elt_1=t[1];
          return afterUpdate_1<string>(() =>(((el_6.elt)as any)).style.color);
        }, (t?) =>"green", "updated style").For<any>((a:[Var<string>, Elt_1, Element]) => {
          unmount_1(a[2]);
          return Runner_1.Zero<any>();
        }));
        const _14:TestBuilder=Test_1("Prop with V");
        const rv_3:Var<boolean>=_c_3.Create_1<boolean>(false);
        const el_3:Elt_1=Doc.Element("input", [DynamicProp_1<boolean>("disabled", rv_3.View)], []);
        _14.Run<any>(Runner_1.Yield<[Var<boolean>, Elt_1, Element]>(([rv_3, el_3, mount_1((el_3 as Doc))]as [Var<boolean>, Elt_1, Element])).EqualMsgAsync<boolean>((t:[Var<boolean>, Elt_1, Element]) => {
          const el_6:Elt_1=t[1];
          return afterUpdate_1<boolean>(() =>(((el_6.elt)as any)).disabled);
        }, (t?) => false, "initially enabled").For<[Var<boolean>, Elt_1, Element]>((a:[Var<boolean>, Elt_1, Element]) => {
          const rv_6:Var<boolean>=a[0];
          rv_6.Set(true);
          return Runner_1.Yield<[Var<boolean>, Elt_1, Element]>(([rv_6, a[1], a[2]]as [Var<boolean>, Elt_1, Element]));
        }).EqualMsgAsync<boolean>((t:[Var<boolean>, Elt_1, Element]) => {
          const el_6:Elt_1=t[1];
          return afterUpdate_1<boolean>(() =>(((el_6.elt)as any)).disabled);
        }, (t?) => true, "disabled after var change").For<any>((a:[Var<boolean>, Elt_1, Element]) => {
          unmount_1(a[2]);
          return Runner_1.Zero<any>();
        }));
        const _15:TestBuilder=Test_1("Boolean attribute from View");
        const rv_4:Var<boolean>=_c_3.Create_1<boolean>(true);
        const el_4:Elt_1=Doc.Element("button", [DynamicBool_1("disabled", rv_4.View)], [Doc.TextNode("button")]);
        _15.Run<any>(Runner_1.Yield<[Var<boolean>, Elt_1, Element]>(([rv_4, el_4, mount_1((el_4 as Doc))]as [Var<boolean>, Elt_1, Element])).EqualMsgAsync<boolean>((t:[Var<boolean>, Elt_1, Element]) => {
          const el_6:Elt_1=t[1];
          return afterUpdate_1<boolean>(() => el_6.elt.hasAttribute("disabled"));
        }, (t?) => true, "attribute set").For<[Var<boolean>, Elt_1, Element]>((a:[Var<boolean>, Elt_1, Element]) => {
          const rv_6:Var<boolean>=a[0];
          rv_6.Set(false);
          return Runner_1.Yield<[Var<boolean>, Elt_1, Element]>(([rv_6, a[1], a[2]]as [Var<boolean>, Elt_1, Element]));
        }).EqualMsgAsync<boolean>((t:[Var<boolean>, Elt_1, Element]) => {
          const el_6:Elt_1=t[1];
          return afterUpdate_1<boolean>(() => el_6.elt.hasAttribute("disabled"));
        }, (t?) => false, "attribute removed").For<any>((a:[Var<boolean>, Elt_1, Element]) => {
          unmount_1(a[2]);
          return Runner_1.Zero<any>();
        }));
        const _16:TestBuilder=Test_1("Dynamic attribute");
        const rv_5:Var<string>=_c_3.Create_1<string>("first");
        const el_5:Elt_1=Doc.Element("div", [Dynamic_3("title", rv_5.View)], []);
        _16.Run<any>(Runner_1.Yield<[Var<string>, Elt_1, Element]>(([rv_5, el_5, mount_1((el_5 as Doc))]as [Var<string>, Elt_1, Element])).EqualMsgAsync<string>((t:[Var<string>, Elt_1, Element]) => {
          const el_6:Elt_1=t[1];
          return afterUpdate_1<string>(() => el_6.elt.getAttribute("title"));
        }, (t?) =>"first", "initial value").For<[Var<string>, Elt_1, Element]>((a:[Var<string>, Elt_1, Element]) => {
          const rv_6:Var<string>=a[0];
          rv_6.Set("second");
          return Runner_1.Yield<[Var<string>, Elt_1, Element]>(([rv_6, a[1], a[2]]as [Var<string>, Elt_1, Element]));
        }).EqualMsgAsync<string>((t:[Var<string>, Elt_1, Element]) => {
          const el_6:Elt_1=t[1];
          return afterUpdate_1<string>(() => el_6.elt.getAttribute("title"));
        }, (t?) =>"second", "updated value").For<any>((a:[Var<string>, Elt_1, Element]) => {
          unmount_1(a[2]);
          return Runner_1.Zero<any>();
        }));
        const _17:TestBuilder=Test_1("Popover");
        const popup:Elt_1=Doc.Element("div", [Attr_1.Create("id", "test-popover"), Attr_1.Create("popover", "manual")], [Doc.TextNode("Popover")]);
        const btn:Elt_1=Doc.Element("button", [Attr_1.Create("popovertarget", "test-popover"), Attr_1.Create("popovertargetaction", "toggle")], [Doc.TextNode("Toggle")]);
        _17.Run<any>(Runner_1.Yield<[Elt_1, Elt_1, Element]>(([popup, btn, mount_1(Doc.Concat([(popup as Doc), (btn as Doc)]))]as [Elt_1, Elt_1, Element])).EqualMsg<string>((t:[Elt_1, Elt_1, Element]) => t[0].elt.getAttribute("popover"), (t?) =>"manual", "popover attribute").EqualMsg<string>((t:[Elt_1, Elt_1, Element]) => t[1].elt.getAttribute("popovertarget"), (t?) =>"test-popover", "popovertarget attribute").EqualMsg<string>((t:[Elt_1, Elt_1, Element]) => t[1].elt.getAttribute("popovertargetaction"), (t?) =>"toggle", "popovertargetaction attribute").IsFalseMsg((t:[Elt_1, Elt_1, Element]) => t[0].elt.matches(":popover-open"), "initially hidden").For<[Elt_1, Elt_1, Element]>((a:[Elt_1, Elt_1, Element]) => {
          const btn_1:Elt_1=a[1];
          (((btn_1.elt)as HTMLElement)).click();
          return Runner_1.Yield<[Elt_1, Elt_1, Element]>(([a[0], btn_1, a[2]]as [Elt_1, Elt_1, Element]));
        }).IsTrueMsg((t:[Elt_1, Elt_1, Element]) => t[0].elt.matches(":popover-open"), "shown after click").For<[Elt_1, Elt_1, Element]>((a:[Elt_1, Elt_1, Element]) => {
          const btn_1:Elt_1=a[1];
          (((btn_1.elt)as HTMLElement)).click();
          return Runner_1.Yield<[Elt_1, Elt_1, Element]>(([a[0], btn_1, a[2]]as [Elt_1, Elt_1, Element]));
        }).IsFalseMsg((t:[Elt_1, Elt_1, Element]) => t[0].elt.matches(":popover-open"), "hidden after second click").For<any>((a:[Elt_1, Elt_1, Element]) => {
          unmount_1(a[2]);
          return Runner_1.Zero<any>();
        }));
      }};
      globalThis.QUnit.module(((s_6 as {name:string,run:((a?:void) => void)})).name);
      this.AttrTest=(s_6 as {name:string,run:((a?:void) => void)});
      const _9:TestCategoryBuilder=TestCategory_2("Reactive Doc");
      const s_7={name:_9.name, run:() => {
        const _11:TestBuilder=Test_1("textView");
        const rv:Var<string>=_c_3.Create_1<string>("first");
        const el:Elt_1=Doc.Element("div", [], [(((Doc.TextView(rv.View))as any)as Doc)]);
        _11.Run<any>(Runner_1.Yield<[Var<string>, Elt_1, Element]>(([rv, el, mount_1((el as Doc))]as [Var<string>, Elt_1, Element])).EqualMsgAsync<string>((t:[Var<string>, Elt_1, Element]) => {
          const el_3:Elt_1=t[1];
          return afterUpdate_1<string>(() =>(((el_3 as any)as Elt_1)).GetText());
        }, (t?) =>"first", "initial text").For<[Var<string>, Elt_1, Element]>((a:[Var<string>, Elt_1, Element]) => {
          const rv_3:Var<string>=a[0];
          rv_3.Set("second");
          return Runner_1.Yield<[Var<string>, Elt_1, Element]>(([rv_3, a[1], a[2]]as [Var<string>, Elt_1, Element]));
        }).EqualMsgAsync<string>((t:[Var<string>, Elt_1, Element]) => {
          const el_3:Elt_1=t[1];
          return afterUpdate_1<string>(() =>(((el_3 as any)as Elt_1)).GetText());
        }, (t?) =>"second", "updated text").For<any>((a:[Var<string>, Elt_1, Element]) => {
          unmount_1(a[2]);
          return Runner_1.Zero<any>();
        }));
        const _12:TestBuilder=Test_1("V notation for a Doc");
        const rv_1:Var<string>=_c_3.Create_1<string>("ab");
        const el_1:Elt_1=Doc.Element("div", [], [(((Doc.EmbedView((((Map_5<string, Doc>((_18) =>((Doc.Element("ul", [], map_4<string, Doc>((c:string) =>((Doc.Element("li", [], [Doc.TextNode(c)]))as Doc), (_18 as IEnumerable<string>))))as Doc), rv_1.View))as any)as (() => Snap<Doc>))))as any)as Doc)]);
        _12.Run<any>(Runner_1.Yield<[Var<string>, Elt_1, Element, ((a?:void) => [number, string])]>(([rv_1, el_1, mount_1((el_1 as Doc)), () =>([el_1.elt.querySelectorAll("li").length, (((el_1 as any)as Elt_1)).GetText()]as [number, string])]as [Var<string>, Elt_1, Element, ((a?:void) => [number, string])])).EqualMsgAsync<[number, string]>((t:[Var<string>, Elt_1, Element, ((a?:void) => [number, string])]) => afterUpdate_1<[number, string]>(t[3]), (t?) =>([2, "ab"]as [number, string]), "initial list").For<[Var<string>, Elt_1, Element, ((a?:void) => [number, string])]>((a:[Var<string>, Elt_1, Element, ((a?:void) => [number, string])]) => {
          const rv_3:Var<string>=a[0];
          rv_3.Set("xyz");
          return Runner_1.Yield<[Var<string>, Elt_1, Element, ((a?:void) => [number, string])]>(([rv_3, a[1], a[2], a[3]]as [Var<string>, Elt_1, Element, ((a?:void) => [number, string])]));
        }).EqualMsgAsync<[number, string]>((t:[Var<string>, Elt_1, Element, ((a?:void) => [number, string])]) => afterUpdate_1<[number, string]>(t[3]), (t?) =>([3, "xyz"]as [number, string]), "updated list").For<any>((a:[Var<string>, Elt_1, Element, ((a?:void) => [number, string])]) => {
          unmount_1(a[2]);
          return Runner_1.Zero<any>();
        }));
        const _13:TestBuilder=Test_1("BindSeqCached keeps nodes");
        const lm:ListModel<string, string>=Create_3<string, string>((x:string) => x, ((ofArray_1(["a", "b"]))as IEnumerable<string>));
        const el_2:Elt_1=Doc.Element("ul", [], [(((Doc.Convert<string, IEnumerable<string>>(((((x:string) =>((Doc.Element("li", [], [Doc.TextNode(x)]))as Doc))as any)as ((a:string) => Doc)), lm.v))as any)as Doc)]);
        _13.Run<any>(Runner_1.Yield<[ListModel<string, string>, Elt_1, Element, ((a?:void) => Node), [Node]]>(([lm, el_2, mount_1((el_2 as Doc)), () =>(el_2.elt.querySelectorAll("li"))[0], ([null]as [Node])]as [ListModel<string, string>, Elt_1, Element, ((a?:void) => Node), [Node]])).EqualMsgAsync<string>((t:[ListModel<string, string>, Elt_1, Element, ((a?:void) => Node), [Node]]) => {
          const el_3:Elt_1=t[1];
          const firstItem:((a?:void) => Node)=t[3];
          const first:[Node]=t[4];
          return afterUpdate_1<string>(() => {
            first[0]=firstItem();
            return(((el_3 as any)as Elt_1)).GetText();
          });
        }, (t?) =>"ab", "initial items").For<[ListModel<string, string>, Elt_1, Element, ((a?:void) => Node), [Node]]>((a:[ListModel<string, string>, Elt_1, Element, ((a?:void) => Node), [Node]]) => {
          const lm_1:ListModel<string, string>=a[0];
          lm_1.Append("c");
          return Runner_1.Yield<[ListModel<string, string>, Elt_1, Element, ((a?:void) => Node), [Node]]>(([lm_1, a[1], a[2], a[3], a[4]]as [ListModel<string, string>, Elt_1, Element, ((a?:void) => Node), [Node]]));
        }).EqualMsgAsync<string>((t:[ListModel<string, string>, Elt_1, Element, ((a?:void) => Node), [Node]]) => {
          const el_3:Elt_1=t[1];
          return afterUpdate_1<string>(() =>(((el_3 as any)as Elt_1)).GetText());
        }, (t?) =>"abc", "after add").EqualMsgAsync<boolean>((t:[ListModel<string, string>, Elt_1, Element, ((a?:void) => Node), [Node]]) => {
          const firstItem:((a?:void) => Node)=t[3];
          const first:[Node]=t[4];
          return afterUpdate_1<boolean>(() => firstItem()===first[0]);
        }, (t?) => true, "existing node kept").For<[ListModel<string, string>, Elt_1, Element, ((a?:void) => Node), [Node]]>((a:[ListModel<string, string>, Elt_1, Element, ((a?:void) => Node), [Node]]) => {
          const lm_1:ListModel<string, string>=a[0];
          lm_1.RemoveByKey("a");
          return Runner_1.Yield<[ListModel<string, string>, Elt_1, Element, ((a?:void) => Node), [Node]]>(([lm_1, a[1], a[2], a[3], a[4]]as [ListModel<string, string>, Elt_1, Element, ((a?:void) => Node), [Node]]));
        }).EqualMsgAsync<string>((t:[ListModel<string, string>, Elt_1, Element, ((a?:void) => Node), [Node]]) => {
          const el_3:Elt_1=t[1];
          return afterUpdate_1<string>(() =>(((el_3 as any)as Elt_1)).GetText());
        }, (t?) =>"bc", "after remove").For<any>((a:[ListModel<string, string>, Elt_1, Element, ((a?:void) => Node), [Node]]) => {
          unmount_1(a[2]);
          return Runner_1.Zero<any>();
        }));
        const _14:TestBuilder=Test_1("Button");
        const clicks=[0];
        const btn=Doc.Button("Click me", [], () => {
          ((clicks as [number]))[0]=((clicks as [number]))[0]+1|0;
        });
        _14.Run<any>(Runner_1.Yield<[[number], Elt_1, Element]>(([(clicks as [number]), ((btn as any)as Elt_1), mount_1((((btn as any)as Elt_1)as Doc))]as [[number], Elt_1, Element])).EqualMsg<string>((t:[[number], Elt_1, Element]) =>((((t[1])as any)as Elt_1)).GetText(), (t?) =>"Click me", "caption").For<[[number], Elt_1, Element]>((a:[[number], Elt_1, Element]) => {
          const btn_1:Elt_1=a[1];
          (((btn_1.elt)as HTMLElement)).click();
          (((btn_1.elt)as HTMLElement)).click();
          return Runner_1.Yield<[[number], Elt_1, Element]>(([a[0], btn_1, a[2]]as [[number], Elt_1, Element]));
        }).EqualMsg<number>((t:[[number], Elt_1, Element]) => t[0][0], (t?) => 2, "callback called on each click").For<any>((a:[[number], Elt_1, Element]) => {
          unmount_1(a[2]);
          return Runner_1.Zero<any>();
        }));
        const _15:TestBuilder=Test_1("EltUpdater");
        const counter_2:Var<number>=_c_3.Create_1<number>(0);
        const updater=((((Doc.Element("div", [], []))as any)as Elt_1)).ToUpdater();
        const host:Element=mount_1((((updater as any)as EltUpdater)as Doc));
        const child:Elt_1=Doc.Element("span", [], [(((Doc.TextView(Map_5<number, string>(String, counter_2.View)))as any)as Doc)]);
        (((updater as any)as EltUpdater)).elt.appendChild(((child.elt)as Node));
        (((updater as any)as EltUpdater)).AddUpdated(child);
        counter_2.Set(1);
        _15.Run<any>(Runner_1.Yield<[Var<number>, EltUpdater, Element, Elt_1]>(([counter_2, ((updater as any)as EltUpdater), host, child]as [Var<number>, EltUpdater, Element, Elt_1])).EqualMsgAsync<string>((t:[Var<number>, EltUpdater, Element, Elt_1]) => {
          const child_1:Elt_1=t[3];
          return afterUpdate_1<string>(() =>(((child_1 as any)as Elt_1)).GetText());
        }, (t?) =>"1", "added child is updated").For<[Var<number>, EltUpdater, Element, Elt_1]>((a:[Var<number>, EltUpdater, Element, Elt_1]) => {
          const updater_1:EltUpdater=a[1];
          const counter_3:Var<number>=a[0];
          const child_1:Elt_1=a[3];
          updater_1.RemoveUpdated(child_1);
          counter_3.Set(2);
          return Runner_1.Yield<[Var<number>, EltUpdater, Element, Elt_1]>(([counter_3, updater_1, a[2], child_1]as [Var<number>, EltUpdater, Element, Elt_1]));
        }).EqualMsgAsync<string>((t:[Var<number>, EltUpdater, Element, Elt_1]) => {
          const child_1:Elt_1=t[3];
          return afterUpdate_1<string>(() =>(((child_1 as any)as Elt_1)).GetText());
        }, (t?) =>"1", "removed child is not updated").For<[Var<number>, EltUpdater, Element, Elt_1]>((a:[Var<number>, EltUpdater, Element, Elt_1]) => {
          const updater_1:EltUpdater=a[1];
          const counter_3:Var<number>=a[0];
          const child_1:Elt_1=a[3];
          updater_1.AddUpdated(child_1);
          counter_3.Set(3);
          return Runner_1.Yield<[Var<number>, EltUpdater, Element, Elt_1]>(([counter_3, updater_1, a[2], child_1]as [Var<number>, EltUpdater, Element, Elt_1]));
        }).EqualMsgAsync<string>((t:[Var<number>, EltUpdater, Element, Elt_1]) => {
          const child_1:Elt_1=t[3];
          return afterUpdate_1<string>(() =>(((child_1 as any)as Elt_1)).GetText());
        }, (t?) =>"3", "re-added child is updated").For<[Var<number>, EltUpdater, Element, Elt_1]>((a:[Var<number>, EltUpdater, Element, Elt_1]) => {
          const updater_1:EltUpdater=a[1];
          const counter_3:Var<number>=a[0];
          updater_1.RemoveAllUpdated();
          counter_3.Set(4);
          return Runner_1.Yield<[Var<number>, EltUpdater, Element, Elt_1]>(([counter_3, updater_1, a[2], a[3]]as [Var<number>, EltUpdater, Element, Elt_1]));
        }).EqualMsgAsync<string>((t:[Var<number>, EltUpdater, Element, Elt_1]) => {
          const child_1:Elt_1=t[3];
          return afterUpdate_1<string>(() =>(((child_1 as any)as Elt_1)).GetText());
        }, (t?) =>"3", "RemoveAllUpdated stops updates").For<any>((a:[Var<number>, EltUpdater, Element, Elt_1]) => {
          unmount_1(a[2]);
          return Runner_1.Zero<any>();
        }));
        const _16:TestBuilder=Test_1("Runtime template holes");
        LoadLocalTemplates_1("local");
        const clicks_1=[0];
        const rv_2:Var<string>=_c_3.Create_1<string>("initial");
        const host_1:Element=globalThis.document.createElement("div");
        globalThis.document.body.appendChild((host_1 as Node));
        const _17=NamedTemplate_1("local", ((Some_1<string>("holes"))as FSharpOption<string>), [((new Text_1("text", "filled text"))as TemplateHole), ((new Attribute("attr", Class_1("filled-attr")))as TemplateHole), ((new Event_1("click", (a?) =>(a_1?) => {
          ((clicks_1 as [number]))[0]=((clicks_1 as [number]))[0]+1|0;
        }))as TemplateHole), ((new VarStr("input", rv_2))as TemplateHole)]);
        LoadLocalTemplates_1("");
        Doc.Run(host_1, ((((_17 as any)as Doc)as any)as Doc));
        _16.Run<any>(Runner_1.Yield<[[number], Var<string>, Element, ((a:string) => Element)]>(([(clicks_1 as [number]), rv_2, host_1, (sel:string) => host_1.querySelector(sel)]as [[number], Var<string>, Element, ((a:string) => Element)])).EqualMsgAsync<string>((t:[[number], Var<string>, Element, ((a:string) => Element)]) => {
          const q:((a:string) => Element)=t[3];
          return afterUpdate_1<string>(() => q(".text").textContent);
        }, (t?) =>"filled text", "text hole").IsTrueMsg((t:[[number], Var<string>, Element, ((a:string) => Element)]) => t[3](".attr").classList.contains("filled-attr"), "attribute hole").For<[[number], Var<string>, Element, ((a:string) => Element)]>((a:[[number], Var<string>, Element, ((a:string) => Element)]) => {
          const q:((a:string) => Element)=a[3];
          (((q("button"))as HTMLElement)).click();
          return Runner_1.Yield<[[number], Var<string>, Element, ((a:string) => Element)]>(([a[0], a[1], a[2], q]as [[number], Var<string>, Element, ((a:string) => Element)]));
        }).EqualMsg<number>((t:[[number], Var<string>, Element, ((a:string) => Element)]) => t[0][0], (t?) => 1, "event hole").EqualMsg<string>((t:[[number], Var<string>, Element, ((a:string) => Element)]) =>(((t[3]("input"))as any)).value, (t?) =>"initial", "var hole rendered").For<[[number], Var<string>, Element, ((a:string) => Element)]>((a:[[number], Var<string>, Element, ((a:string) => Element)]) => {
          const q:((a:string) => Element)=a[3];
          (((q("input"))as any)).value=("typed"as any);
          trigger_1(q("input"), "input");
          return Runner_1.Yield<[[number], Var<string>, Element, ((a:string) => Element)]>(([a[0], a[1], a[2], q]as [[number], Var<string>, Element, ((a:string) => Element)]));
        }).EqualMsg<string>((t:[[number], Var<string>, Element, ((a:string) => Element)]) => t[1].Get(), (t?) =>"typed", "var hole updates var").For<[[number], Var<string>, Element, ((a:string) => Element)]>((a:[[number], Var<string>, Element, ((a:string) => Element)]) => {
          const rv_3:Var<string>=a[1];
          rv_3.Set("set from var");
          return Runner_1.Yield<[[number], Var<string>, Element, ((a:string) => Element)]>(([a[0], rv_3, a[2], a[3]]as [[number], Var<string>, Element, ((a:string) => Element)]));
        }).EqualMsgAsync<string>((t:[[number], Var<string>, Element, ((a:string) => Element)]) => {
          const q:((a:string) => Element)=t[3];
          return afterUpdate_1<string>(() =>(((q("input"))as any)).value);
        }, (t?) =>"set from var", "var change updates input").For<any>((a:[[number], Var<string>, Element, ((a:string) => Element)]) => {
          unmount_1(a[2]);
          return Runner_1.Zero<any>();
        }));
      }};
      globalThis.QUnit.module(((s_7 as {name:string,run:((a?:void) => void)})).name);
      this.DocTest=(s_7 as {name:string,run:((a?:void) => void)});
      const _10:TestCategoryBuilder=TestCategory_2("Lens and Submitter");
      const s_8={name:_10.name, run:() => {
        const _11:TestBuilder=Test_1("Lens");
        const rv:Var<Rec>=_c_3.Create_1<Rec>(New_15("a", New_16("b", "c")));
        _11.Run<[Var<Rec>, Var<string>]>(Runner_1.Yield<[Var<Rec>, Var<string>]>(([rv, _c_3.Lens<Rec, string>(rv, (r:Rec) => r.y.z, (_16, _17) => New_15(_16.x, New_16(_17, _16.y.t)))]as [Var<Rec>, Var<string>])).EqualMsg<string>((t:[Var<Rec>, Var<string>]) => t[1].Get(), (t?) =>"b", "get through lens").For<[Var<Rec>, Var<string>]>((a:[Var<Rec>, Var<string>]) => {
          const lz:Var<string>=a[1];
          lz.Set("B");
          return Runner_1.Yield<[Var<Rec>, Var<string>]>(([a[0], lz]as [Var<Rec>, Var<string>]));
        }).EqualMsg<Rec>((t:[Var<Rec>, Var<string>]) => t[0].Get(), (t?) => New_15("a", New_16("B", "c")), "set through lens").For<[Var<Rec>, Var<string>]>((a:[Var<Rec>, Var<string>]) => {
          const rv_4:Var<Rec>=a[0];
          rv_4.Set(New_15("a", New_16("Z", "c")));
          return Runner_1.Yield<[Var<Rec>, Var<string>]>(([rv_4, a[1]]as [Var<Rec>, Var<string>]));
        }).EqualMsgAsync<string>((t:[Var<Rec>, Var<string>]) => GetAsync_1<string>(t[1].View), (t?) =>"Z", "lens view follows var"));
        const _12:TestBuilder=Test_1("LensAuto");
        const rv_1:Var<Rec>=_c_3.Create_1<Rec>(New_15("a", New_16("b", "c")));
        _12.Run<[Var<Rec>, Var<string>]>(Runner_1.Yield<[Var<Rec>, Var<string>]>(([rv_1, _c_3.Lens<Rec, string>(rv_1, (r:Rec) => r.y.z, (_16, _17) => New_15(_16.x, New_16(_17, _16.y.t)))]as [Var<Rec>, Var<string>])).EqualMsg<string>((t:[Var<Rec>, Var<string>]) => t[1].Get(), (t?) =>"b", "get through lens").For<[Var<Rec>, Var<string>]>((a:[Var<Rec>, Var<string>]) => {
          const lz:Var<string>=a[1];
          lz.Set("B");
          return Runner_1.Yield<[Var<Rec>, Var<string>]>(([a[0], lz]as [Var<Rec>, Var<string>]));
        }).EqualMsg<Rec>((t:[Var<Rec>, Var<string>]) => t[0].Get(), (t?) => New_15("a", New_16("B", "c")), "set through lens").For<[Var<Rec>, Var<string>]>((a:[Var<Rec>, Var<string>]) => {
          const rv_4:Var<Rec>=a[0];
          rv_4.Set(New_15("a", New_16("Z", "c")));
          return Runner_1.Yield<[Var<Rec>, Var<string>]>(([rv_4, a[1]]as [Var<Rec>, Var<string>]));
        }).EqualMsgAsync<string>((t:[Var<Rec>, Var<string>]) => GetAsync_1<string>(t[1].View), (t?) =>"Z", "lens view follows var"));
        const _13:TestBuilder=Test_1("Submitter.Create");
        const rv_2:Var<number>=_c_3.Create_1<number>(1);
        _13.Run<[Var<number>, Submitter<number>]>(Runner_1.Yield<[Var<number>, Submitter<number>]>(([rv_2, new Submitter<number>(rv_2.View, 0)]as [Var<number>, Submitter<number>])).EqualMsgAsync<number>((t:[Var<number>, Submitter<number>]) => GetAsync_1<number>(t[1].view), (t?) => 0, "initial value").For<[Var<number>, Submitter<number>]>((a:[Var<number>, Submitter<number>]) => {
          const rv_4:Var<number>=a[0];
          rv_4.Set(2);
          return Runner_1.Yield<[Var<number>, Submitter<number>]>(([rv_4, a[1]]as [Var<number>, Submitter<number>]));
        }).EqualMsgAsync<number>((t:[Var<number>, Submitter<number>]) => GetAsync_1<number>(t[1].view), (t?) => 0, "input change alone has no effect").For<[Var<number>, Submitter<number>]>((a:[Var<number>, Submitter<number>]) => {
          const s_9:Submitter<number>=a[1];
          s_9.Trigger();
          return Runner_1.Yield<[Var<number>, Submitter<number>]>(([a[0], s_9]as [Var<number>, Submitter<number>]));
        }).EqualMsgAsync<number>((t:[Var<number>, Submitter<number>]) => GetAsync_1<number>(t[1].view), (t?) => 2, "trigger takes input value").For<[Var<number>, Submitter<number>]>((a:[Var<number>, Submitter<number>]) => {
          const rv_4:Var<number>=a[0];
          rv_4.Set(3);
          return Runner_1.Yield<[Var<number>, Submitter<number>]>(([rv_4, a[1]]as [Var<number>, Submitter<number>]));
        }).EqualMsgAsync<number>((t:[Var<number>, Submitter<number>]) => GetAsync_1<number>(t[1].view), (t?) => 2, "no effect until next trigger"));
        const _14:TestBuilder=Test_1("Submitter.CreateOption");
        const rv_3:Var<string>=_c_3.Create_1<string>("a");
        _14.Run<[Var<string>, Submitter<FSharpOption<string>>]>(Runner_1.Yield<[Var<string>, Submitter<FSharpOption<string>>]>(([rv_3, CreateOption_1<string>(rv_3.View)]as [Var<string>, Submitter<FSharpOption<string>>])).EqualMsgAsync<FSharpOption<string>>((t:[Var<string>, Submitter<FSharpOption<string>>]) => GetAsync_1<FSharpOption<string>>(t[1].view), (t?) => null, "initial value").For<[Var<string>, Submitter<FSharpOption<string>>]>((a:[Var<string>, Submitter<FSharpOption<string>>]) => {
          const s_9:Submitter<FSharpOption<string>>=a[1];
          s_9.Trigger();
          return Runner_1.Yield<[Var<string>, Submitter<FSharpOption<string>>]>(([a[0], s_9]as [Var<string>, Submitter<FSharpOption<string>>]));
        }).EqualMsgAsync<FSharpOption<string>>((t:[Var<string>, Submitter<FSharpOption<string>>]) => GetAsync_1<FSharpOption<string>>(t[1].view), (t?) =>((Some_1<string>("a"))as FSharpOption<string>), "after trigger"));
        const _15:TestBuilder=Test_1("MapSeqCached and Sequence of Var views (ui#67)");
        const inputs:Var<IEnumerable<Var<boolean>>>=_c_3.Create_1<IEnumerable<Var<boolean>>>((([]as any)as IEnumerable<Var<boolean>>));
        _15.Run<[Var<IEnumerable<Var<boolean>>>, (() => Snap<number>)]>(Runner_1.Yield<[Var<IEnumerable<Var<boolean>>>, (() => Snap<number>)]>(([inputs, Map_5<IEnumerable<boolean>, number>(length_2, Join_2(MapCached_1<IEnumerable<(() => Snap<boolean>)>, (() => Snap<IEnumerable<boolean>>)>(Sequence_2, MapSeqCached_1<Var<boolean>, (() => Snap<boolean>), IEnumerable<Var<boolean>>>((x:Var<boolean>) => x.View, inputs.View))))]as [Var<IEnumerable<Var<boolean>>>, (() => Snap<number>)])).EqualMsgAsync<number>((t:[Var<IEnumerable<Var<boolean>>>, (() => Snap<number>)]) => GetAsync_1<number>(t[1]), (t?) => 0, "empty").For<[Var<IEnumerable<Var<boolean>>>, (() => Snap<number>)]>((a:[Var<IEnumerable<Var<boolean>>>, (() => Snap<number>)]) => {
          const inputs_1:Var<IEnumerable<Var<boolean>>>=a[0];
          inputs_1.Set(((FSharpList_1.Cons<Var<boolean>>(_c_3.Create_1<boolean>(false), ofSeq_2<Var<boolean>>(inputs_1.Get())))as FSharpList<Var<boolean>>));
          return Runner_1.Yield<[Var<IEnumerable<Var<boolean>>>, (() => Snap<number>)]>(([inputs_1, a[1]]as [Var<IEnumerable<Var<boolean>>>, (() => Snap<number>)]));
        }).EqualMsgAsync<number>((t:[Var<IEnumerable<Var<boolean>>>, (() => Snap<number>)]) => GetAsync_1<number>(t[1]), (t?) => 1, "after first add").For<[Var<IEnumerable<Var<boolean>>>, (() => Snap<number>)]>((a:[Var<IEnumerable<Var<boolean>>>, (() => Snap<number>)]) => {
          const inputs_1:Var<IEnumerable<Var<boolean>>>=a[0];
          inputs_1.Set(((FSharpList_1.Cons<Var<boolean>>(_c_3.Create_1<boolean>(false), ofSeq_2<Var<boolean>>(inputs_1.Get())))as FSharpList<Var<boolean>>));
          return Runner_1.Yield<[Var<IEnumerable<Var<boolean>>>, (() => Snap<number>)]>(([inputs_1, a[1]]as [Var<IEnumerable<Var<boolean>>>, (() => Snap<number>)]));
        }).EqualMsgAsync<number>((t:[Var<IEnumerable<Var<boolean>>>, (() => Snap<number>)]) => GetAsync_1<number>(t[1]), (t?) => 2, "after second add").For<[Var<IEnumerable<Var<boolean>>>, (() => Snap<number>)]>((a:[Var<IEnumerable<Var<boolean>>>, (() => Snap<number>)]) => {
          const inputs_1:Var<IEnumerable<Var<boolean>>>=a[0];
          inputs_1.Set((([]as any)as IEnumerable<Var<boolean>>));
          return Runner_1.Yield<[Var<IEnumerable<Var<boolean>>>, (() => Snap<number>)]>(([inputs_1, a[1]]as [Var<IEnumerable<Var<boolean>>>, (() => Snap<number>)]));
        }).EqualMsgAsync<number>((t:[Var<IEnumerable<Var<boolean>>>, (() => Snap<number>)]) => GetAsync_1<number>(t[1]), (t?) => 0, "after removing all"));
      }};
      globalThis.QUnit.module(((s_8 as {name:string,run:((a?:void) => void)})).name);
      this.LensAndSubmitterTest=(s_8 as {name:string,run:((a?:void) => void)});
      this.themeStorageKey="websharper-ui-theme";
      this.theme=_c_3.Create_1<string>("light");
      this.themeLabel=Map_5<string, string>((t:string) => t=="dark"?"\u2600\ufe0f Light mode":"\ud83c\udf19 Dark mode", theme_1().View);
    }
  }
  return $StartupCode_Main_1;
});
type _c_1 = InstanceType<typeof _c_1>
type $StartupCode_Main = InstanceType<typeof _c_1>
let _c_3=Lazy((_i) => {
  class Var_2 extends Object_1 {
    static {
      _c_3=((_i(this))as any);
    }
    static Create_1<T0>(v:T0):Var<T0> {
      return((new ConcreteVar<T0>(false, ({s:((Ready_1<T0>(v, []))as SnapState<T0>)}as Snap<T0>), v))as Var<T0>);
    }
    static Lens<T0, T1>(var_1:Var<T0>, get_2:((a:T0) => T1), update:((a:T0, b:T1) => T0)):Var<T1> {
      const id:string=Id_3();
      const view:(() => Snap<T1>)=Map_5<T0, T1>(get_2, var_1.View);
      return new class extends Var<T1>{
        constructor(){
          super();
        }
        Get(){
          return get_2(var_1.Get());
        }
        Set(v){
          return var_1.Update((t:T0) => update(t, v));
        }
        SetFinal(v){
          return this.Set(v);
        }
        Update(f){
          return var_1.Update((t:T0) => update(t, f(get_2(t))));
        }
        UpdateMaybe(f){
          return var_1.UpdateMaybe((t:T0) => {
            const x=f(get_2(t));
            return x==null?null:((Some_1<T0>(update(t, ((((x as any)).$0)as T1))))as FSharpOption<T0>);
          });
        }
        get View(){
          return view;
        }
        get Id(){
          return id;
        }
      }();
    }
    static CreateWaiting<T0>():Var<T0> {
      return((new ConcreteVar<T0>(false, ({s:((Waiting_1<T0>([], []))as SnapState<T0>)}as Snap<T0>), null))as Var<T0>);
    }
    static Set<T0>(var_1:Var<T0>, value:T0):void {
      var_1.Set(value);
    }
    static Update<T0>(var_1:Var<T0>, fn:((a:T0) => T0)):void {
      _c_3.Set<T0>(var_1, fn(var_1.Get()));
    }
    static SetFinal<T0>(var_1:Var<T0>, value:T0):void {
      var_1.SetFinal(value);
    }
    static Create():Var<void> {
      return((new ConcreteVar<void>(false, ({s:((Ready_1<void>(void 0, []))as SnapState<void>)}as Snap<void>), void 0))as Var<void>);
    }
    static { }
  }
  return Var_2;
});
type _c_3 = InstanceType<typeof _c_3>
type Var_1 = InstanceType<typeof _c_3>
function Map_5<T0, T1>(fn:((a:T0) => T1), a:(() => Snap<T0>)):(() => Snap<T1>) {
  return CreateLazy_1<T1>(() => Map_6<T0, T1>(fn, a()));
}
function Map2_2<T0, T1, T2>(fn:((a:T0, b:T1) => T2), a:(() => Snap<T0>), a_1:(() => Snap<T1>)):(() => Snap<T2>) {
  return CreateLazy_1<T2>(() => Map2_3<T0, T1, T2>(fn, a(), a_1()));
}
function MapCached_1<T0, T1>(fn:((a:T0) => T1), v:(() => Snap<T0>)):(() => Snap<T1>) {
  return MapCachedBy_2<T0, T1>(Equals_1, fn, v);
}
function Sequence_2<T0>(views:IEnumerable<(() => Snap<T0>)>):(() => Snap<IEnumerable<T0>>) {
  return CreateLazy_1<IEnumerable<T0>>(() => Sequence_3(map_4<(() => Snap<T0>), Snap<T0>>((a:(() => Snap<T0>)) => a(), views)));
}
function Join_2<T0>(a:(() => Snap<(() => Snap<T0>)>)):(() => Snap<T0>) {
  return CreateLazy_1<T0>(() => Join_3<T0>(a()));
}
function GetAsync_1<T0>(v:(() => Snap<T0>)){
  return(((FromContinuations_1<T0>((ok:((a:T0) => void), a?, a_1?) => Get_3<T0>(ok, v)))as any)as ((a:AsyncBody<T0>) => void));
}
function Const_3<T0>(x:T0):(() => Snap<T0>) {
  const o={s:((Forever_1<T0>(x))as SnapState<T0>)};
  return() =>(o as Snap<T0>);
}
function ConstAsync_1<T0>(a):(() => Snap<T0>) {
  const o:Snap<T0>=CreateForeverAsync_1<T0>(a);
  return() => o;
}
function MapCachedBy_2<T0, T1>(eq:((a:T0, b:T0) => boolean), fn:((a:T0) => T1), a:(() => Snap<T0>)):(() => Snap<T1>) {
  const vref=[null];
  return CreateLazy_1<T1>(() => MapCachedBy_3<T0, T1>(eq, (vref as [FSharpOption<[T0, T1]>]), fn, a()));
}
function MapAsync_3<T0, T1>(fn:((a:T0) => any), a:(() => Snap<T0>)):(() => Snap<T1>) {
  return CreateLazy_1<T1>(() => MapAsync_4<T0, T1>(fn, a()));
}
function MapAsync2_1<T0, T1, T2>(fn:((a:T0, b:T1) => any), v1:(() => Snap<T0>), v2:(() => Snap<T1>)):(() => Snap<T2>) {
  return MapAsync_3<((a:AsyncBody<T2>) => void), T2>((x) => x, Map2_2<T0, T1, ((a:AsyncBody<T2>) => void)>(fn, v1, v2));
}
function Apply_1<T0, T1>(fn:(() => Snap<((a:T0) => T1)>), view:(() => Snap<T0>)):(() => Snap<T1>) {
  return Map2_2<((a:T0) => T1), T0, T1>((_1, _2) => _1(_2), fn, view);
}
function BindInner_1<T0, T1>(fn:((a:T0) => (() => Snap<T1>)), view:(() => Snap<T0>)):(() => Snap<T1>) {
  return JoinInner_2<T1>(Map_5<T0, (() => Snap<T1>)>(fn, view));
}
function Bind_3<T0, T1>(fn:((a:T0) => (() => Snap<T1>)), view:(() => Snap<T0>)):(() => Snap<T1>) {
  return Join_2<T1>(Map_5<T0, (() => Snap<T1>)>(fn, view));
}
function UpdateWhile_1<T0>(def:T0, v1:(() => Snap<boolean>), v2:(() => Snap<T0>)):(() => Snap<T0>) {
  let value=def;
  return BindInner_1<boolean, T0>((pred:boolean) => pred?Map_5<T0, T0>((v:T0) => {
    value=v;
    return v;
  }, v2):Const_3<T0>(value), v1);
}
function SnapshotOn_2<T0, T1>(def:T0, a:(() => Snap<T1>), a_1:(() => Snap<T0>)):(() => Snap<T0>) {
  const sInit={s:((Ready_1<T0>(def, []))as SnapState<T0>)};
  return CreateLazy_1<T0>(() => {
    const s1:Snap<T1>=a();
    return((sInit as Snap<T0>)).s==null?SnapshotOn_3<T1, T0>(s1, a_1()):(WhenObsolete_1<T1>(s1, ((sInit as Snap<T0>)as ISnap)),(sInit as Snap<T0>));
  });
}
function Get_3<T0>(f:((a:T0) => void), a:(() => Snap<T0>)):void {
  let ok:boolean=false;
  function obs(){
    WhenRun_1<T0>(a(), (v:T0) => {
      if(!ok){
        ok=true;
        f(v);
      }
    }, () => {
      if(!ok)obs();
    });
  }
  obs();
}
function WithInit_2<T0>(x:T0, a:(() => Snap<T0>)):(() => Snap<T0>) {
  return CreateLazy_1<T0>(() => WithInit_3<T0>(x, a()));
}
function WithInitOption_2<T0>(a:(() => Snap<T0>)):(() => Snap<FSharpOption<T0>>) {
  return CreateLazy_1<FSharpOption<T0>>(() => WithInitOption_3(a()));
}
function MapSeqCached_1<T0, T1, T2 extends IEnumerable<any>>(conv:((a:T0) => T1), view:(() => Snap<T2>)):(() => Snap<IEnumerable<T1>>) {
  return MapSeqCachedBy_1<T0, T1, T0, T2>((x:T0) => x, conv, view);
}
function CreateLazy_1<T0>(observe:((a?:void) => Snap<T0>)):(() => Snap<T0>) {
  const lv={c:(null as any), o:observe};
  return() => {
    let c:Snap<T0>=((lv as {c:Snap<T0>,o:((a?:void) => Snap<T0>)})).c;
    if((c as any)===null){
      c=((lv as {c:Snap<T0>,o:((a?:void) => Snap<T0>)})).o();
      ((lv as {c:Snap<T0>,o:((a?:void) => Snap<T0>)})).c=c;
      const _1=c.s;
      if(_1!=null&&_1.$==0)((lv as {c:Snap<T0>,o:((a?:void) => Snap<T0>)})).o=null;
      else WhenObsoleteRun_1<T0>(c, () => {
        ((lv as {c:Snap<T0>,o:((a?:void) => Snap<T0>)})).c=null;
      });
      return c;
    }
    else return c;
  };
}
function MapSeqCachedBy_1<T0, T1, T2, T3 extends IEnumerable<any>>(key:((a:T0) => T2), conv:((a:T0) => T1), view:(() => Snap<T3>)):(() => Snap<IEnumerable<T1>>) {
  let state=new Dictionary<T2, T1>("New");
  return Map_5<T3, IEnumerable<T1>>((xs:T3) => {
    const prevState:Dictionary<T2, T1>=state;
    const newState:Dictionary<T2, T1>=new Dictionary<T2, T1>("New");
    const result=mapInPlace_2<T0, T1>((x:T0) => {
      const k:T2=key(x);
      const res:T1=prevState.ContainsKey(k)?prevState.Item(k):conv(x);
      newState.set_Item(k, res);
      return res;
    }, ofSeq_3<T0>((xs as IEnumerable<T0>)));
    state=newState;
    return(result as IEnumerable<T1>);
  }, view);
}
function JoinInner_2<T0>(a:(() => Snap<(() => Snap<T0>)>)):(() => Snap<T0>) {
  return CreateLazy_1<T0>(() => JoinInner_3<T0>(a()));
}
function Sink_1<T0>(act:((a:T0) => void), a:(() => Snap<T0>)):void {
  function loop(){
    WhenRun_1<T0>(a(), act, () => {
      scheduler_1().Fork(loop);
    });
  }
  scheduler_1().Fork(loop);
}
function Map2Unit_2(a:(() => Snap<void>), a_1:(() => Snap<void>)):(() => Snap<void>) {
  return CreateLazy_1<void>(() => Map2Unit_3(a(), a_1()));
}
function Map3_2<T0, T1, T2, T3>(fn:((a:T0, b:T1, c:T2) => T3), a:(() => Snap<T0>), a_1:(() => Snap<T1>), a_2:(() => Snap<T2>)):(() => Snap<T3>) {
  return CreateLazy_1<T3>(() => Map3_3<T0, T1, T2, T3>(fn, a(), a_1(), a_2()));
}
function Create_3<T0, T1>(key:((a:T1) => T0), init_8:IEnumerable<T1>):ListModel<T0, T1> {
  return CreateWithStorage_1<T0, T1>(key, InMemory_1<T1>(ofSeq_3<T1>(init_8)));
}
function CreateWithStorage_1<T0, T1>(key:((a:T1) => T0), storage:Storage<T1>):ListModel<T0, T1> {
  return new ListModel<T0, T1>("New_3", key, storage);
}
function Wrap_1<T0, T1, T2>(underlying:ListModel<T0, T2>, extract:((a:T1) => T2), createItem:((a:T2) => T1), updateItem:((a:T1, b:T2) => T1)):ListModel<T0, T1> {
  let state=new Dictionary<T0, T1>("New");
  const init_8:(T1)[]=map_5<T2, T1>((u:T2) => {
    const t:T1=createItem(u);
    state.set_Item(underlying.key(u), t);
    return t;
  }, underlying.u0076ar.Get());
  return new ListModel<T0, T1>("New", (a:T1) => underlying.key(extract(a)), _c_3.Lens<(T2)[], (T1)[]>(underlying.u0076ar, (us:(T2)[]) => {
    const newState:Dictionary<T0, T1>=new Dictionary<T0, T1>("New");
    const ts:(T1)[]=map_5<T2, T1>((u:T2) => {
      const k:T0=underlying.key(u);
      const t:T1=state.ContainsKey(k)?updateItem(state.Item(k), u):createItem(u);
      newState.set_Item(k, t);
      return t;
    }, us);
    state=newState;
    return ts;
  }, (_1, _2) => {
    const newState:Dictionary<T0, T1>=new Dictionary<T0, T1>("New");
    const us:(T2)[]=map_5<T1, T2>((t:T1) => {
      const u:T2=extract(t);
      newState.set_Item(underlying.key(u), t);
      return u;
    }, _2);
    state=newState;
    return us;
  }), InMemory_1<T1>(init_8));
}
function ofArray_1<T0>(arr:(T0)[]):FSharpList<T0> {
  let r:FSharpList<T0>=FSharpList_1.Empty;
  for(let i=length_3<any>(((arr as any)as any[]))-1|0, _1=0;i>=_1;i--)r=((FSharpList_1.Cons<T0>(get_1<T0>(arr, i), r))as FSharpList<T0>);
  return r;
}
function ofSeq_2<T0>(s:IEnumerable<T0>):FSharpList<T0> {
  if(s instanceof FSharpList_1)return((s as any)as FSharpList<T0>);
  else if(s instanceof Array)return ofArray_1<T0>(((s as any)as (T0)[]));
  else {
    const e:IEnumerator_1<T0>=Get_2<T0>(s);
    try {
      let r:FSharpList<T0>;
      let go:boolean=e.MoveNext();
      if(!go)return FSharpList_1.Empty;
      else {
        const res:FSharpList<T0>=Create_6(FSharpList_1, {$:1});
        r=res;
        while(go)
          {
            ((r as any)).$0=((e.Current)as any);
            if(e.MoveNext()){
              const t:FSharpList<T0>=Create_6(FSharpList_1, {$:1});
              r=(((r as any)).$1=(t as any),t);
            }
            else go=false;
          }
        ((r as any)).$1=((FSharpList_1.Empty)as any);
        return res;
      }
    }
    finally {
      if(typeof(e as any)=="object"&&isIDisposable_1((e as any)))(((e as any)as IDisposable)).Dispose();
    }
  }
}
function map_3<T0, T1>(f:((a:T0) => T1), x:FSharpList<T0>):FSharpList<T1> {
  let r:FSharpList<T1>, l:FSharpList<T0>, go:boolean;
  if(x.$==0)return((x as any)as FSharpList<T1>);
  else {
    const res:FSharpList<T1>=Create_6(FSharpList_1, {$:1});
    r=res;
    l=x;
    go=true;
    while(go)
      {
        ((r as any)).$0=((f(l.$0))as any);
        l=l.$1;
        if(l.$==0)go=false;
        else {
          const t:FSharpList<T1>=Create_6(FSharpList_1, {$:1});
          r=(((r as any)).$1=(t as any),t);
        }
      }
    ((r as any)).$1=((FSharpList_1.Empty)as any);
    return res;
  }
}
function sort_1<T0>(l:FSharpList<T0>):FSharpList<T0> {
  const a:(T0)[]=ofList_1<T0>(l);
  sortInPlace_1<T0>(a);
  return ofArray_1<T0>(a);
}
function iter_4<T0>(f:((a:T0) => void), l:FSharpList<T0>):void {
  let r:FSharpList<T0>=l;
  while(r.$==1)
    {
      f(head_3<T0>(((r as any)as FSharpList<T0>)));
      r=tail_1<T0>(((r as any)as FSharpList<T0>));
    }
}
function init_6<T0>(s:number, f:((a:number) => T0)):FSharpList<T0> {
  return ofArray_1<T0>(init_7<T0>(s, f));
}
function mapi_1<T0, T1>(f:((a:number, b:T0) => T1), x:FSharpList<T0>):FSharpList<T1> {
  let r:FSharpList<T1>, l:FSharpList<T0>, i:number, go:boolean;
  if(x.$==0)return((x as any)as FSharpList<T1>);
  else {
    const res:FSharpList<T1>=Create_6(FSharpList_1, {$:1});
    r=res;
    l=x;
    i=0;
    go=true;
    while(go)
      {
        ((r as any)).$0=((f(i, l.$0))as any);
        l=l.$1;
        if(l.$==0)go=false;
        else {
          const t:FSharpList<T1>=Create_6(FSharpList_1, {$:1});
          r=(((r as any)).$1=(t as any),t);
          i=i+1|0;
        }
      }
    ((r as any)).$1=((FSharpList_1.Empty)as any);
    return res;
  }
}
function exists_3<T0>(p:((a:T0) => boolean), x:FSharpList<T0>):boolean {
  let e:boolean=false;
  let l:FSharpList<T0>=x;
  while(!e&&l.$==1)
    {
      e=p(l.$0);
      l=l.$1;
    }
  return e;
}
function filter_4<T0>(p:((a:T0) => boolean), x:FSharpList<T0>):FSharpList<T0> {
  let res:FSharpList<T0>, r:FSharpList<T0>, l:FSharpList<T0>, go:boolean;
  if(x.$==0)return x;
  else {
    res=FSharpList_1.Empty;
    r=res;
    l=x;
    go=true;
    while(go)
      {
        if(p(l.$0)){
          if(res.$==0){
            res=Create_6(FSharpList_1, {$:1});
            r=res;
          }
          else {
            const t:FSharpList<T0>=Create_6(FSharpList_1, {$:1});
            r=(((r as any)).$1=(t as any),t);
          }
          const v=l.$0;
          ((r as any)).$=(1 as any);
          ((r as any)).$0=(v as any);
        }
        l=l.$1;
        if(l.$==0)go=false;
      }
    if(!(res.$==0))((r as any)).$1=((FSharpList_1.Empty)as any);
    return res;
  }
}
function head_3<T0>(l:FSharpList<T0>):T0 {
  return l.$==1?((((l as any)).$0)as T0):listEmpty_1<T0>();
}
function tail_1<T0>(l:FSharpList<T0>):FSharpList<T0> {
  return l.$==1?((((l as any)).$1)as FSharpList<T0>):listEmpty_1<FSharpList<T0>>();
}
function append_3<T0>(x:FSharpList<T0>, y:FSharpList<T0>):FSharpList<T0> {
  let r:FSharpList<T0>, l:FSharpList<T0>, go:boolean;
  if(x.$==0)return y;
  else if(y.$==0)return x;
  else {
    const res:FSharpList<T0>=Create_6(FSharpList_1, {$:1});
    r=res;
    l=x;
    go=true;
    while(go)
      {
        ((r as any)).$0=((l.$0)as any);
        l=l.$1;
        if(l.$==0)go=false;
        else {
          const t:FSharpList<T0>=Create_6(FSharpList_1, {$:1});
          r=(((r as any)).$1=(t as any),t);
        }
      }
    ((r as any)).$1=(y as any);
    return res;
  }
}
function contains_1<T0>(el:T0, x:FSharpList<T0>):boolean {
  let c:boolean=false;
  let l:FSharpList<T0>=x;
  while(!c&&l.$==1)
    {
      c=Equals_1<T0>(el, l.$0);
      l=l.$1;
    }
  return c;
}
function listEmpty_1<T0>():T0 {
  throw((new ArgumentException("New_2", "The input list was empty."))as Error);
}
function New_11(Name:string, Done:Var<boolean>):DemoTask {
  return{Name:Name, Done:Done};
}
interface DemoTask {
  Name:string;
  Done:Var<boolean>;
}
class ListModel<T0, T1>extends Object_1 {
  key:((a:T1) => T0);
  u0076ar:Var<(T1)[]>;
  storage:Storage<T1>;
  v:(() => Snap<IEnumerable<T1>>);
  it:Dictionary<T0, Snap<FSharpOption<T1>>>;
  ContainsKey(key:T0):boolean {
    return exists_4<T1>((it:T1) => Equals_1<T0>(this.key(it), key), this.u0076ar.Get());
  }
  get LengthAsView():(() => Snap<number>) {
    return Map_5<(T1)[], number>((arr:(T1)[]) => length_3<any>(((arr as any)as any[])), this.u0076ar.View);
  }
  RemoveByKey(key:T0):void {
    this.u0076ar.Set(this.storage.SRemoveIf((i:T1) => Equals_1<T0>(this.key(i), key), this.u0076ar.Get()));
    this.ObsoleteKey(key);
  }
  Wrap<T2>(extract:((a:T2) => T1), wrap:((a:T1) => T2), update:((a:T2, b:T1) => T2)):ListModel<T0, T2> {
    return Wrap_1<T0, T2, T1>(this, extract, wrap, update);
  }
  UpdateBy(fn:((a:T1) => FSharpOption<T1>), key:T0):void {
    const v:(T1)[]=this.u0076ar.Get();
    const m:FSharpOption<number>=tryFindIndex_2<T1>((it:T1) => Equals_1<T0>(this.key(it), key), v);
    if(m!=null&&m.$==1){
      const index=((m as any)).$0;
      const m_1:FSharpOption<T1>=fn(get_1<T1>(v, (index as number)));
      if(m_1!=null&&m_1.$==1){
        this.u0076ar.Set(this.storage.SSetAt((index as number), ((((m_1 as any)).$0)as T1), v));
        this.ObsoleteKey(key);
      }
    }
  }
  Append(item:T1):void {
    const v:(T1)[]=this.u0076ar.Get();
    const t:T0=this.key(item);
    const m:FSharpOption<number>=tryFindIndex_2<T1>((it:T1) => Equals_1<T0>(this.key(it), t), v);
    if(m!=null&&m.$==1)this.u0076ar.Set(this.storage.SSetAt(((((m as any)).$0)as number), item, v));
    else this.u0076ar.Set(this.storage.SAppend(item, v));
    this.ObsoleteKey(t);
  }
  ObsoleteKey(key:T0):void {
    let o:Snap<FSharpOption<T1>>=null;
    const m:[boolean, Snap<FSharpOption<T1>>]=[this.it.TryGetValue(key, {get:() => o, set:(v:Snap<FSharpOption<T1>>) => {
      o=v;
    }}), o];
    if(m[0]){
      Obsolete_1<any>(((((m[1])as ISnap)as any)as Snap<any>));
      this.it.RemoveKey(key);
    }
  }
  GetEnumerator():IEnumerator_1<T1> {
    return Get_2<T1>((((this.u0076ar.Get())as any)as IEnumerable<T1>));
  }
  GetEnumerator0():IEnumerator {
    return Get0_1((((this.u0076ar.Get())as any)as IEnumerable_1));
  }
  static New_3<T0, T1>(key:((a:T1) => T0), storage:Storage<T1>):ListModel<T0, T1> {
    return new ListModel<T0, T1>("New_3", key, storage);
  }
  static New<T0, T1>(key:((a:T1) => T0), var_1:Var<(T1)[]>, storage:Storage<T1>):ListModel<T0, T1> {
    return new ListModel<T0, T1>("New", key, var_1, storage);
  }
  constructor(i:"New_3", key:((a:T1) => T0), storage:Storage<T1>)
  constructor(i:"New", key:((a:T1) => T0), var_1:Var<(T1)[]>, storage:Storage<T1>)
  constructor(i, _1?, _2?, _3?){
    let key, storage;
    if(i=="New_3"){
      key=_1;
      storage=_2;
      i="New";
      _1=key;
      _2=_c_3.Create_1(ofSeq_3(distinctBy_1<T1, T0>(key, ((storage.SInit())as IEnumerable<T1>))));
      _3=storage;
    }
    const key_1=_1;
    const var_1=_2;
    const storage_1=_3;
    super();
    this.key=key_1;
    this.u0076ar=var_1;
    this.storage=storage_1;
    this.v=Map_5<(T1)[], IEnumerable<T1>>((x:(T1)[]) =>((x.slice())as IEnumerable<T1>), this.u0076ar.View);
    this.it=new Dictionary<T0, Snap<FSharpOption<T1>>>("New");
  }
}
function filter_3<T0>(f:((a:T0) => boolean), s:IEnumerable<T0>):IEnumerable<T0> {
  return{GetEnumerator:((() => {
    const o:IEnumerator_1<T0>=Get_2<T0>(s);
    return(((new T_1<void, T0>(void 0, ((null as any)as T0), (e:T_1<void, T0>) => {
      let c:T0;
      let loop:boolean=o.MoveNext();
      let res:boolean=false;
      while(loop)
        {
          c=o.Current;
          f(c)?(((e as any)).c=(c as any),res=true,loop=false):!o.MoveNext()?loop=false:void 0;
        }
      return res;
    }, (a?) => {
      o.Dispose();
    }))as any)as IEnumerator_1<T0>);
  })as any)};
}
function length_2<T0>(s:IEnumerable<T0>):number {
  let i:number;
  if(s instanceof Array||Equals_1<any>(typeof(s as any), "string"))return(((s as any)as string)).length;
  else {
    i=0;
    const e:IEnumerator_1<T0>=Get_2<T0>(s);
    try {
      while(e.MoveNext())
        i=i+1|0;
      return i;
    }
    finally {
      if(typeof(e as any)=="object"&&isIDisposable_1((e as any)))(((e as any)as IDisposable)).Dispose();
    }
  }
}
function unfold_1<T0, T1>(f:((a:T0) => FSharpOption<[T1, T0]>), s:T0):IEnumerable<T1> {
  return{GetEnumerator:((() =>(((new T_1<T0, T1>(s, ((null as any)as T1), (e:T_1<T0, T1>) => {
    const m:FSharpOption<[T1, T0]>=f(e.s);
    return m==null?false:(((e as any)).c=(((((((m as any)).$0)as [T1, T0]))[0])as any),((e as any)).s=(((((((m as any)).$0)as [T1, T0]))[1])as any),true);
  }, (((void 0)as any)as ((a:T_1<T0, T1>) => void))))as any)as IEnumerator_1<T1>))as any)};
}
function map_4<T0, T1>(f:((a:T0) => T1), s:IEnumerable<T0>):IEnumerable<T1> {
  return{GetEnumerator:((() => {
    const en:IEnumerator_1<T0>=Get_2<T0>(s);
    return(((new T_1<void, T1>(void 0, ((null as any)as T1), (e:T_1<void, T1>) => en.MoveNext()&&(((e as any)).c=((f(en.Current))as any),true), (a?) => {
      en.Dispose();
    }))as any)as IEnumerator_1<T1>);
  })as any)};
}
function head_2<T0>(s:IEnumerable<T0>):T0 {
  const e:IEnumerator_1<T0>=Get_2<T0>(s);
  try {
    return e.MoveNext()?e.Current:insufficientArg_1<T0>();
  }
  finally {
    if(typeof(e as any)=="object"&&isIDisposable_1((e as any)))(((e as any)as IDisposable)).Dispose();
  }
}
function nth_1<T0>(index:number, s:IEnumerable<T0>):T0 {
  if(index<0)throw((new ArgumentException("New_2", "The input must be non-negative."))as Error);
  let pos:number=-1;
  const e:IEnumerator_1<T0>=Get_2<T0>(s);
  try {
    while(pos<index)
      {
        !e.MoveNext()?insufficientArg_1<void>():void 0;
        pos=pos+1|0;
      }
    return e.Current;
  }
  finally {
    if(typeof(e as any)=="object"&&isIDisposable_1((e as any)))(((e as any)as IDisposable)).Dispose();
  }
}
function init_4<T0>(n:number, f:((a:number) => T0)):IEnumerable<T0> {
  return take_1<T0>(n, initInfinite_1<T0>(f));
}
function append_2<T0>(s1:IEnumerable<T0>, s2:IEnumerable<T0>):IEnumerable<T0> {
  return{GetEnumerator:((() => {
    const e1:IEnumerator_1<T0>=Get_2<T0>(s1);
    let first:boolean=true;
    return(((new T_1<IEnumerator_1<T0>, T0>(e1, ((null as any)as T0), (x:T_1<IEnumerator_1<T0>, T0>) => {
      if(x.s.MoveNext()){
        ((x as any)).c=((x.s.Current)as any);
        return true;
      }
      else {
        const x_1=x.s;
        if(!Equals_1<IDisposable>((x_1 as IDisposable), null))((x_1 as IDisposable)).Dispose();
        ((x as any)).s=(null as any);
        return first&&(first=false,((x as any)).s=((Get_2<T0>(s2))as any),x.s.MoveNext()?(((x as any)).c=((x.s.Current)as any),true):(x.s.Dispose(),((x as any)).s=(null as any),false));
      }
    }, (x:T_1<IEnumerator_1<T0>, T0>) => {
      const x_1=x.s;
      if(!Equals_1<IDisposable>((x_1 as IDisposable), null))((x_1 as IDisposable)).Dispose();
    }))as any)as IEnumerator_1<T0>);
  })as any)};
}
function take_1<T0>(n:number, s:IEnumerable<T0>):IEnumerable<T0> {
  n<0?nonNegative_1<void>():void 0;
  return{GetEnumerator:((() => {
    let e=Get_2<T0>(s);
    return(((new T_1<number, T0>(0, ((null as any)as T0), (o:T_1<number, T0>) => {
      ((o as any)).s=((o.s+1|0)as any);
      if(o.s>n)return false;
      else {
        const en:IEnumerator_1<T0>=e;
        return Equals_1<IEnumerator_1<T0>>(en, null)?insufficient_1<boolean>():en.MoveNext()?(((o as any)).c=((en.Current)as any),o.s===n?(en.Dispose(),e=null):void 0,true):(en.Dispose(),e=null,insufficient_1<boolean>());
      }
    }, (a?) => {
      const x=e;
      if(!Equals_1<IDisposable>((x as IDisposable), null))((x as IDisposable)).Dispose();
    }))as any)as IEnumerator_1<T0>);
  })as any)};
}
function initInfinite_1<T0>(f:((a:number) => T0)):IEnumerable<T0> {
  return{GetEnumerator:((() =>(((new T_1<number, T0>(0, ((null as any)as T0), (e:T_1<number, T0>) => {
    ((e as any)).c=((f(e.s))as any);
    ((e as any)).s=((e.s+1|0)as any);
    return true;
  }, (((void 0)as any)as ((a:T_1<number, T0>) => void))))as any)as IEnumerator_1<T0>))as any)};
}
function distinctBy_1<T0, T1>(f:((a:T0) => T1), s:IEnumerable<T0>):IEnumerable<T0> {
  return{GetEnumerator:((() => {
    const o:IEnumerator_1<T0>=Get_2<T0>(s);
    const seen:HashSet<T1>=new HashSet<T1>("New");
    return(((new T_1<void, T0>(void 0, ((null as any)as T0), (e:T_1<void, T0>) => {
      let cur:T0, has:boolean;
      if(o.MoveNext()){
        cur=o.Current;
        has=seen.SAdd(f(cur));
        while(!has&&o.MoveNext())
          {
            cur=o.Current;
            has=seen.SAdd(f(cur));
          }
        return has&&(((e as any)).c=(cur as any),true);
      }
      else return false;
    }, (a?) => {
      o.Dispose();
    }))as any)as IEnumerator_1<T0>);
  })as any)};
}
function fold_1<T0, T1>(f:((a:T1, b:T0) => T1), x:T1, s:IEnumerable<T0>):T1 {
  let r:T1=x;
  const e:IEnumerator_1<T0>=Get_2<T0>(s);
  try {
    while(e.MoveNext())
      r=f(r, e.Current);
    return r;
  }
  finally {
    if(typeof(e as any)=="object"&&isIDisposable_1((e as any)))(((e as any)as IDisposable)).Dispose();
  }
}
function findIndex_1<T0>(p:((a:T0) => boolean), s:IEnumerable<T0>):number {
  const m:FSharpOption<number>=tryFindIndex_3<T0>(p, s);
  if(m==null)throw((new KeyNotFoundException("New_1"))as Error);
  else return((((m as any)).$0)as number);
}
function tryFindIndex_3<T0>(ok:((a:T0) => boolean), s:IEnumerable<T0>):FSharpOption<number> {
  const e:IEnumerator_1<T0>=Get_2<T0>(s);
  try {
    let loop:boolean=true;
    let i:number=0;
    while(loop&&e.MoveNext())
      if(ok(e.Current))loop=false;
      else i=i+1|0;
    return loop?null:((Some_1<number>(i))as FSharpOption<number>);
  }
  finally {
    if(typeof(e as any)=="object"&&isIDisposable_1((e as any)))(((e as any)as IDisposable)).Dispose();
  }
}
function iter_5<T0>(p:((a:T0) => void), s:IEnumerable<T0>):void {
  const e:IEnumerator_1<T0>=Get_2<T0>(s);
  try {
    while(e.MoveNext())
      p(e.Current);
  }
  finally {
    if(typeof(e as any)=="object"&&isIDisposable_1((e as any)))(((e as any)as IDisposable)).Dispose();
  }
}
function max_1<T0>(s:IEnumerable<T0>):T0 {
  const e:IEnumerator_1<T0>=Get_2<T0>(s);
  try {
    if(!e.MoveNext())seqEmpty_1<void>();
    let m:T0=e.Current;
    while(e.MoveNext())
      {
        const x:T0=e.Current;
        if(Compare_1<T0>(x, m)===1)m=x;
      }
    return m;
  }
  finally {
    if(typeof(e as any)=="object"&&isIDisposable_1((e as any)))(((e as any)as IDisposable)).Dispose();
  }
}
function forall_3<T0>(p:((a:T0) => boolean), s:IEnumerable<T0>):boolean {
  return!exists_5<T0>((x:T0) =>!p(x), s);
}
function seqEmpty_1<T0>():T0 {
  throw((new ArgumentException("New_2", "The input sequence was empty."))as Error);
}
function exists_5<T0>(p:((a:T0) => boolean), s:IEnumerable<T0>):boolean {
  const e:IEnumerator_1<T0>=Get_2<T0>(s);
  try {
    let r:boolean=false;
    while(!r&&e.MoveNext())
      r=p(e.Current);
    return r;
  }
  finally {
    if(typeof(e as any)=="object"&&isIDisposable_1((e as any)))(((e as any)as IDisposable)).Dispose();
  }
}
function Simple_1<T0>(inter:Interpolation<T0>, easing:Easing, dur:number, x:T0, y:T0):{Compute:((a:number) => T0),Duration:number} {
  return({Compute:(t:number) => inter.Interpolate(easing.TransformTime(t/dur), x, y), Duration:dur}as {Compute:((a:number) => T0),Duration:number});
}
function Const_4<T0>(v:T0):{Compute:((a:number) => T0),Duration:number} {
  return Const_5<T0>(v);
}
function get_UseAnimations_1():boolean {
  return UseAnimations_1();
}
function Play_1(anim:Anim_1){
  const f=() => {
    const x=Run_1(() => { }, Actions_1(anim));
    const f_1=() => {
      Finalize_1(anim);
      return(((Return_1<void>(void 0))as any)as ((a:AsyncBody<void>) => void));
    };
    return(((Bind_2<any, any>(((x as any)as ((a:AsyncBody<any>) => void)), (_1, _2) =>((((f_1 as any)as ((a:any) => ((a:AsyncBody<any>) => void))))(_1))(_2)))as any)as ((a:AsyncBody<void>) => void));
  };
  return(((Delay_1<any>((_1, _2) =>((((f as any)as ((a?:void) => ((a:AsyncBody<any>) => void))))(_1))(_2)))as any)as ((a:AsyncBody<void>) => void));
}
function Append_2(a:Anim_1, a_1:Anim_1):Anim_1 {
  return((Anim_1(Append_3<Animation_T>(((a.$0)as AppendList<Animation_T>), ((a_1.$0)as AppendList<Animation_T>))))as Anim_1);
}
function Run_1(k:((a?:void) => void), anim:{Compute:((a:number) => void),Duration:number}){
  const dur:number=anim.Duration;
  if(dur===0)return(((Zero_1())as any)as ((a:AsyncBody<void>) => void));
  else {
    const c=(ok:((a?:void) => void)) => {
      function loop(start:number){
        return(now:number) => {
          const t:number=now-start;
          anim.Compute(t);
          k();
          return t<=dur?void requestAnimationFrame((t_1:number) => {
            (loop(start))(t_1);
          }):ok();
        };
      }
      requestAnimationFrame((t:number) => {
        (loop(t))(t);
      });
    };
    return(((FromContinuations_1<void>((_1, _2, _3) => c.apply(null, [_1, _2, _3])))as any)as ((a:AsyncBody<void>) => void));
  }
}
function Anim_1(Item:AppendList<Animation_T>):Anim_1 {
  return{$:0, $0:Item};
}
function Concat_2(xs:IEnumerable<Anim_1>):Anim_1 {
  return Anim_1(Concat_3(map_4<Anim_1, AppendList<Animation_T>>(List_1, xs)));
}
function get_Empty_2():Anim_1 {
  return((Anim_1(Empty_4()))as Anim_1);
}
function Map_7<T0, T1>(f:((a:T0) => T1), anim:{Compute:((a:number) => T0),Duration:number}):{Compute:((a:number) => T1),Duration:number} {
  const f_1=anim.Compute;
  return Def_1<T1>(anim.Duration, (x:number) => f(f_1(x)));
}
function Pack_1(anim:{Compute:((a:number) => void),Duration:number}):Anim_1 {
  return((Anim_1(Single_1<Animation_T>(({$:1, $0:anim}as Animation_T))))as Anim_1);
}
function WhenDone_1(f:((a?:void) => void), main:Anim_1):Anim_1 {
  return Append_2(((Anim_1(Single_1<Animation_T>(({$:0, $0:f}as Animation_T))))as Anim_1), main);
}
interface Anim_Anim {
  $:0;
  $0:AppendList<Animation_T>;
}
type Anim_1 = (Anim_Anim)
class Easing extends Object_1 {
  transformTime:((a:number) => number);
  static get CubicInOut():Easing {
    return CubicInOut_1();
  }
  static Custom(f:((a:number) => number)):Easing {
    return new Easing(f);
  }
  TransformTime(t:number):number {
    return this.transformTime(t);
  }
  constructor(transformTime:((a:number) => number)){
    super();
    this.transformTime=transformTime;
  }
}
function get_Double_1():Interpolation<number> {
  return((DoubleInterpolation_1.DoubleInterpolation)as Interpolation<number>);
}
function Create_4<T0>(ch:((a:T0, b:T0) => {Compute:((a:number) => T0),Duration:number})):Trans<T0> {
  return new Trans<T0>("New_2", ch);
}
function Enter_1<T0>(f:((a:T0) => {Compute:((a:number) => T0),Duration:number}), tr:Trans<T0>):Trans<T0> {
  return tr.Copy(null, ((Some_1<((a:T0) => {Compute:((a:number) => T0),Duration:number})>(f))as FSharpOption<((a:T0) => {Compute:((a:number) => T0),Duration:number})>), null, ((Some_1<number>(tr.TFlags|2))as FSharpOption<number>));
}
function Exit_1<T0>(f:((a:T0) => {Compute:((a:number) => T0),Duration:number}), tr:Trans<T0>):Trans<T0> {
  return tr.Copy(null, null, ((Some_1<((a:T0) => {Compute:((a:number) => T0),Duration:number})>(f))as FSharpOption<((a:T0) => {Compute:((a:number) => T0),Duration:number})>), ((Some_1<number>(tr.TFlags|4))as FSharpOption<number>));
}
function CanAnimateEnter_1<T0>(tr:Trans<T0>):boolean {
  const c:number=tr.TFlags;
  const flag:number=2;
  return(c&(flag as any))===(flag as any);
}
function CanAnimateExit_1<T0>(tr:Trans<T0>):boolean {
  const c:number=tr.TFlags;
  const flag:number=4;
  return(c&(flag as any))===(flag as any);
}
function AnimateExit_1<T0>(tr:Trans<T0>, x:T0):{Compute:((a:number) => T0),Duration:number} {
  return tr.TExit(x);
}
function AnimateChange_1<T0>(tr:Trans<T0>, x:T0, y:T0):{Compute:((a:number) => T0),Duration:number} {
  return tr.TChange(x, y);
}
function AnimateEnter_1<T0>(tr:Trans<T0>, x:T0):{Compute:((a:number) => T0),Duration:number} {
  return tr.TEnter(x);
}
function New_12(Profile:DemoProfile, Accent:string, Volume:number, Subscribe:boolean):DemoSettings {
  return{
    Profile:Profile, 
    Accent:Accent, 
    Volume:Volume, 
    Subscribe:Subscribe
  };
}
interface DemoSettings {
  Profile:DemoProfile;
  Accent:string;
  Volume:number;
  Subscribe:boolean;
}
function New_13(DisplayName:string, Date_1:string):DemoProfile {
  return{DisplayName:DisplayName, Date:Date_1};
}
interface DemoProfile {
  DisplayName:string;
  Date:string;
}
const Pro_1:Plan={$:1};
const Free_1:Plan={$:0};
const Team_1:Plan={$:2};
interface Free_1 {
  $:0;
}
interface Pro_1 {
  $:1;
}
interface Team_1 {
  $:2;
}
type Plan = (Free_1 | Pro_1 | Team_1)
class ReactiveExtensions extends Object_1 { }
function toSafe_1(s:string):string {
  return s==null?"":s;
}
function Some_1<T0>(Value_2:T0):FSharpOption<T0> {
  return{$:1, $0:Value_2};
}
interface Some_1<T0>{
  $:1;
  $0:T0;
}
type FSharpOption<T0> = (null | Some_1<T0>)
abstract class TemplateHole extends Object_1 {
  abstract get Name():string
  ForTextView():FSharpOption<(() => Snap<string>)> {
    console.warn("Content hole filled with attribute data", ((this.Name)as any));
    return null;
  }
  AddAttribute(a:((a:Element) => ((a:Attr_T) => void)), a_1:Element):void {
    console.warn("Var hole filled with non-Var data", ((this.Name)as any));
  }
  get AsChoiceView():FSharpChoice<string, (() => Snap<string>)> {
    console.warn("Attribute value hole filled with non-text data", ((this.Name)as any));
    return((Choice1Of2_1<string, (() => Snap<string>)>(""))as FSharpChoice<string, (() => Snap<string>)>);
  }
}
class Elt extends TemplateHole {
  name:string;
  fillWith:Doc;
  get Value():Doc {
    return this.fillWith;
  }
  get Name():string {
    return this.name;
  }
  constructor(name:string, fillWith:Doc){
    super();
    this.name=name;
    this.fillWith=fillWith;
  }
}
class Text_1 extends TemplateHole {
  name:string;
  fillWith:string;
  get Value():string {
    return this.fillWith;
  }
  get Name():string {
    return this.name;
  }
  get AsChoiceView():FSharpChoice<string, (() => Snap<string>)> {
    return((Choice1Of2_1<string, (() => Snap<string>)>(this.fillWith))as FSharpChoice<string, (() => Snap<string>)>);
  }
  constructor(name:string, fillWith:string){
    super();
    this.name=name;
    this.fillWith=fillWith;
  }
}
class RunnerControlBody extends Object_1 {
  run:((a?:void) => void);
  ReplaceInDom(e:Node):void {
    if(Equals_1<Element>(globalThis.document.querySelector("#qunit"), null)){
      const fixture:Element=globalThis.document.createElement("div");
      fixture.setAttribute("id", "qunit-fixture");
      const qunit:Element=globalThis.document.createElement("div");
      qunit.setAttribute("id", "qunit");
      const parent:Node=e.parentNode;
      parent.replaceChild((fixture as Node), e);
      parent.insertBefore((qunit as Node), (fixture as Node));
    }
    this.run();
  }
  constructor(run:((a?:void) => void)){
    super();
    this.run=run;
  }
}
interface TestCategory {
  name:string;
  run:((a?:void) => void);
}
function get2D_1<T0>(arr:((T0)[])[], n1:number, n2:number):T0 {
  checkBounds2D_1<T0>(arr, n1, n2);
  return arr[n1][n2];
}
function get_1<T0>(arr:(T0)[], n:number):T0 {
  checkBounds_1<T0>(arr, n);
  return arr[n];
}
function length_3<T0>(arr:any[]):number {
  return((arr as any)).dims===2?Math.imul((((arr as any)as ((any)[])[])).length, (((arr as any)as ((any)[])[])).length?(((arr as any)as ((any)[])[]))[0].length:0):(((arr as any)as (any)[])).length;
}
function create2D_1<T0>(n:number, m:number, x:T0):((T0)[])[] {
  const arr=init_7<(T0)[]>(n, (a?) => create_1<T0>(m, x));
  ((((arr as any)as ((T0)[])[])as any)).dims=(2 as any);
  return((arr as any)as ((T0)[])[]);
}
function set2D_1<T0>(arr:((T0)[])[], n1:number, n2:number, x:T0):void {
  checkBounds2D_1<T0>(arr, n1, n2);
  arr[n1][n2]=x;
}
function checkBounds2D_1<T0>(arr:((T0)[])[], n1:number, n2:number):void {
  if(n1<0||n2<0||n1>=arr.length||n2>=(arr.length?arr[0].length:0))throw((new IndexOutOfRangeException("New_1"))as Error);
}
function checkBounds_1<T0>(arr:(T0)[], n:number):void {
  if(n<0||n>=arr.length)throw((new IndexOutOfRangeException("New_1"))as Error);
}
function set_1<T0>(arr:(T0)[], n:number, x:T0):void {
  checkBounds_1<T0>(arr, n);
  arr[n]=x;
}
class Dictionary<T0, T1>extends Object_1 {
  equals:((a:T0, b:T0) => boolean);
  hash:((a:T0) => number);
  count:number;
  data;
  set_Item(k:T0, v:T1):void {
    this.set(k, v);
  }
  ContainsKey(k:T0):boolean {
    const h:number=this.hash(k);
    const d:({K:T0,V:T1})[]=this.data.get(h);
    return d==null?false:exists_4<{K:T0,V:T1}>((a:{K:T0,V:T1}) => this.equals.apply(null, [(KeyValue_1<T0, T1>(a))[0], k]), d);
  }
  TryGetValue(k:T0, res:(any | any)):boolean {
    const h:number=this.hash(k);
    const d:({K:T0,V:T1})[]=this.data.get(h);
    if(d==null)return false;
    else {
      const v:FSharpOption<T1>=tryPick_1<{K:T0,V:T1}, T1>((a:{K:T0,V:T1}) => {
        const a_1:[T0, T1]=KeyValue_1<T0, T1>(a);
        return this.equals.apply(null, [a_1[0], k])?((Some_1<T1>(a_1[1]))as FSharpOption<T1>):null;
      }, d);
      return v!=null&&v.$==1&&(res.set(((((v as any)).$0)as T1)),true);
    }
  }
  RemoveKey(k:T0):boolean {
    return this.remove(k);
  }
  get Keys():KeyCollection<T0, T1> {
    return(((new KeyCollection<T0, T1>(((this as any)as Dictionary<T0, T1>)))as any)as KeyCollection<T0, T1>);
  }
  set(k:T0, v:T1):void {
    const h:number=this.hash(k);
    const d:({K:T0,V:T1})[]=this.data.get(h);
    if(d==null){
      this.count=this.count+1|0;
      this.data.set(h, new Array({K:k, V:v}));
    }
    else {
      const m:FSharpOption<number>=tryFindIndex_2<{K:T0,V:T1}>((a:{K:T0,V:T1}) => this.equals.apply(null, [(KeyValue_1<T0, T1>(a))[0], k]), d);
      if(m==null){
        this.count=this.count+1|0;
        d.push({K:k, V:v});
      }
      else d[((((m as any)).$0)as number)]={K:k, V:v};
    }
  }
  Item(k:T0):T1 {
    return this.get(k);
  }
  remove(k:T0):boolean {
    const h:number=this.hash(k);
    const d:({K:T0,V:T1})[]=this.data.get(h);
    if(d==null)return false;
    else {
      const r:({K:T0,V:T1})[]=filter_5<{K:T0,V:T1}>((a:{K:T0,V:T1}) =>!this.equals.apply(null, [(KeyValue_1<T0, T1>(a))[0], k]), d);
      return length_3<any>(((r as any)as any[]))<d.length&&(this.count=this.count-1|0,length_3<any>(((r as any)as any[]))===0?this.data["delete"](h):this.data.set(h, r),true);
    }
  }
  get(k:T0):T1 {
    const h:number=this.hash(k);
    const d:({K:T0,V:T1})[]=this.data.get(h);
    return d==null?notPresent_1<T1>():pick_1<{K:T0,V:T1}, T1>((a:{K:T0,V:T1}) => {
      const a_1:[T0, T1]=KeyValue_1<T0, T1>(a);
      return this.equals.apply(null, [a_1[0], k])?((Some_1<T1>(a_1[1]))as FSharpOption<T1>):null;
    }, d);
  }
  get Values():ValueCollection<T0, T1> {
    return(((new ValueCollection<T0, T1>(((this as any)as Dictionary<T0, T1>)))as any)as ValueCollection<T0, T1>);
  }
  GetEnumerator(){
    const m=this.data;
    return((Get0_1((((((Array.prototype.concat.apply([], Array.from(m.values())))as any)as ({K:T0,V:T1})[])as any)as IEnumerable_1)))as any);
  }
  static New<T0, T1>():Dictionary<T0, T1> {
    return new Dictionary<T0, T1>("New");
  }
  constructor(i:"New")
  constructor(i:"New_6", init_8:IEnumerable<{K:T0,V:T1}>, equals:((a:T0, b:T0) => boolean), hash:((a:T0) => number))
  constructor(i, _1?, _2?, _3?){
    if(i=="New"){
      i="New_6";
      _1=([]as IEnumerable<{K:T0,V:T1}>);
      _2=Equals_1;
      _3=Hash_1;
    }
    const init_8=_1;
    const equals=_2;
    const hash=_3;
    super();
    this.equals=equals;
    this.hash=hash;
    this.count=0;
    this.data=new Map();
    const e:IEnumerator_1<{K:T0,V:T1}>=Get_2<{K:T0,V:T1}>(((init_8 as any)as IEnumerable<{K:T0,V:T1}>));
    try {
      while(e.MoveNext())
        {
          const x:{K:T0,V:T1}=e.Current;
          this.set(x.K, x.V);
        }
    }
    finally {
      if(typeof(e as any)=="object"&&isIDisposable_1((e as any)))(((e as any)as IDisposable)).Dispose();
    }
  }
}
function Dynamic_2<T0>(view:(() => Snap<T0>), set_2:((a:Element) => ((a:T0) => void))):Attr_T {
  return((Attr_1.A1(((new DynamicAttrNode<T0>(view, set_2))as IAttrNode)))as Attr_T);
}
function Animated_1<T0>(tr:Trans<T0>, view:(() => Snap<T0>), set_2:((a:Element) => ((a:T0) => void))):Attr_T {
  const node:AnimatedAttrNode<T0>=new AnimatedAttrNode<T0>(tr, view, set_2);
  let flags:number=4;
  if(CanAnimateEnter_1<T0>(tr))flags=flags|1;
  if(CanAnimateExit_1<T0>(tr))flags=flags|2;
  const n=Attr_1.A1((node as IAttrNode));
  SetFlags_1((n as Attr_T), flags);
  return(n as Attr_T);
}
function SetFlags_1(a:Attr_T, f:number):void {
  ((a as any)).flags=(f as any);
}
function Updates_2(dyn:Dyn):(() => Snap<void>) {
  return MapTreeReduce_1<IAttrNode, (() => Snap<void>)>((x:IAttrNode) => x.NChanged, Const_3<void>(void 0), Map2Unit_2, dyn.DynNodes);
}
function AppendTree_1(a:Attr_T, b:Attr_T):Attr_T {
  if((a as any)===null)return b;
  else if((b as any)===null)return a;
  else {
    const x=Attr_1.A2(a, b);
    SetFlags_1((x as Attr_T), Flags_1<Attr_T>(a)|Flags_1<Attr_T>(b));
    return(x as Attr_T);
  }
}
function EmptyAttr_1():Attr_T {
  return _c_13.EmptyAttr;
}
function Insert_1(elem:Element, tree:Attr_T):Dyn {
  const nodes:(IAttrNode)[]=[];
  const oar:(((a:Element) => void))[]=[];
  function loop(node:Attr_T){
    while(true)
      {
        if(!((node as any)===null)){
          if(node!=null&&node.$==1)return nodes.push(((((node as any)).$0)as IAttrNode));
          else if(node!=null&&node.$==2){
            const b=((node as any)).$1;
            const a=((node as any)).$0;
            loop((a as Attr_T));
            node=(b as Attr_T);
          }
          else return node!=null&&node.$==3?(((((node as any)).$0)as ((a:Element) => void)))(elem):node!=null&&node.$==4?oar.push(((((node as any)).$0)as ((a:Element) => void))):void 0;
        }
        else return;
      }
  }
  loop(((tree as any)as Attr_T));
  const arr:(IAttrNode)[]=nodes.slice(0);
  return New_17(elem, Flags_1<Attr_T>(tree), arr, oar.length===0?null:((Some_1<((a:Element) => void)>((el:Element) => {
    iter_5<((a:Element) => void)>((f:((a:Element) => void)) => {
      f(el);
    }, (oar as IEnumerable<((a:Element) => void)>));
  }))as FSharpOption<((a:Element) => void)>));
}
function Empty_3(e:Element):Dyn {
  return New_17(e, 0, [], null);
}
function HasExitAnim_1(attr_1:Dyn):boolean {
  const flag:number=2;
  return(attr_1.DynFlags&(flag as any))===(flag as any);
}
function GetExitAnim_1(dyn:Dyn):Anim_1 {
  return GetAnim_1(dyn, (_1, _2) => _1.NGetExitAnim(_2));
}
function HasEnterAnim_1(attr_1:Dyn):boolean {
  const flag:number=1;
  return(attr_1.DynFlags&(flag as any))===(flag as any);
}
function GetEnterAnim_1(dyn:Dyn):Anim_1 {
  return GetAnim_1(dyn, (_1, _2) => _1.NGetEnterAnim(_2));
}
function HasChangeAnim_1(attr_1:Dyn):boolean {
  const flag:number=4;
  return(attr_1.DynFlags&(flag as any))===(flag as any);
}
function GetChangeAnim_1(dyn:Dyn):Anim_1 {
  return GetAnim_1(dyn, (_1, _2) => _1.NGetChangeAnim(_2));
}
function Flags_1<T0>(a:T0):number {
  return a!==null&&((a as any)).hasOwnProperty("flags")?((a as any)).flags:0;
}
function GetAnim_1(dyn:Dyn, f:((a:IAttrNode, b:Element) => Anim_1)):Anim_1 {
  return Concat_2(((map_5<IAttrNode, Anim_1>((n:IAttrNode) => f(n, dyn.DynElem), dyn.DynNodes))as IEnumerable<Anim_1>));
}
function Sync_2(elem:Element, dyn:Dyn):void {
  iter_3<IAttrNode>((d:IAttrNode) => {
    d.NSync(elem);
  }, dyn.DynNodes);
}
function AddClass_1(element:Element, cl:string):void {
  const c:string=getClass_1(element);
  if(c=="")setClass_1(element, cl);
  else!clsRE_1(cl).test(c)?setClass_1(element, c+" "+cl):void 0;
}
function RemoveClass_1(element:Element, cl:string):void {
  const this_1=clsRE_1(cl);
  setClass_1(element, getClass_1(element).replace(this_1, ((((_1, _2, _3) => _2==""||_3==""?"":" ")as Function)as any)));
}
function getClass_1(element:Element):string {
  return element instanceof SVGElement?element.getAttribute("class"):element.className;
}
function setClass_1(element:Element, value:string):void {
  if(element instanceof SVGElement)element.setAttribute("class", value);
  else element.className=value;
}
function clsRE_1(cls:string):RegExp {
  return new RegExp("(\\s+|^)"+cls+"(?:\\s+"+cls+")*(\\s+|$)", "g");
}
function ParseHTMLIntoFakeRoot_1(elem:string):Element {
  const root:Element=globalThis.document.createElement("div");
  if(!rhtml_1().test(elem)){
    root.appendChild(((globalThis.document.createTextNode(elem))as Node));
    return root;
  }
  else {
    const m:string[]=rtagName_1().exec(elem);
    const tag:string=Equals_1<string[]>(m, null)?"":get_1<string>(m, 1).toLowerCase();
    const w:[number, string, string]=(wrapMap_1())[tag];
    const p:[number, string, string]=((w as any)as boolean)?w:defaultWrap_1();
    root.innerHTML=p[1]+elem.replace(rxhtmlTag_1(), "<$1></$2>")+p[2];
    function unwrap(elt:Node, a:number):Node {
      while(true)
        {
          if(a===0)return elt;
          else {
            const i:number=a;
            elt=elt.lastChild;
            a=i-1|0;
          }
        }
    }
    return(((unwrap((root as Node), p[0]))as any)as Element);
  }
}
function rhtml_1():RegExp {
  return _c_15.rhtml;
}
function wrapMap_1():{[a:string]:[number, string, string]} {
  return _c_15.wrapMap;
}
function defaultWrap_1():[number, string, string] {
  return _c_15.defaultWrap;
}
function rxhtmlTag_1():RegExp {
  return _c_15.rxhtmlTag;
}
function rtagName_1():RegExp {
  return _c_15.rtagName;
}
function IterSelector_1(el:Element, selector:string, f:((a:Element) => void)):void {
  const l:NodeList=el.querySelectorAll(selector);
  for(let i=0, _1=l.length-1|0;i<=_1;i++)f((((l[i])as any)as Element));
}
function ChildrenArray_1(element:Element):Node[] {
  const a:(any)[]=[];
  for(let i=0, _1=element.childNodes.length-1|0;i<=_1;i++)a.push(element.childNodes[i]);
  return a;
}
function InsertAt_1(parent:Element, pos:Node, node:Node):void {
  let _1;
  if(node.parentNode===parent){
    const m:Node=node.nextSibling;
    _1=pos===(Equals_1<Node>(m, null)?null:m);
  }
  else _1=false;
  if(!_1)parent.insertBefore(node, ((pos as any)as Node));
}
function IterSelectorDoc_1(selector:string, f:((a:Element) => void)):void {
  const l:NodeList=globalThis.document.querySelectorAll(selector);
  for(let i=0, _1=l.length-1|0;i<=_1;i++)f((((l[i])as any)as Element));
}
function RemoveNode_1(parent:Element, el:Node):void {
  if(((el.parentNode)as any)===(parent as any))parent.removeChild(el);
}
class View<T0>{
  get V():T0 {
    return FailWith_1<T0>("View<'T>.V can only be called in an argument to a V-enabled function or if 'T = Doc.");
  }
}
function New_14(i:number, n:number, d:number):T {
  return{
    i:i, 
    n:n, 
    d:d
  };
}
interface T {
  i:number;
  n:number;
  d:number;
}
interface FSharpRef<T0>{
  ["0"]:T0;
}
function TestCategory_2(name:string):TestCategoryBuilder {
  return new TestCategoryBuilder(name);
}
function Test_1(name:string):TestBuilder {
  return new TestBuilder((c:((a:any) => void)) => {
    globalThis.QUnit.test(name, c);
  });
}
class TestCategoryBuilder extends Object_1 {
  name:string;
  constructor(name:string){
    super();
    this.name=name;
  }
}
class SubtestBuilder extends Object_1 { }
class TestBuilder extends SubtestBuilder {
  run:((a:((a:any) => void)) => void);
  Run<T0>(e:Runner<T0>):void {
    this.run((asserter) => {
      try {
        const m:FSharpChoice<T0, any>=e.Invoke(asserter);
        if(m.$==1){
          const asy=((m as any)).$0;
          const __done__:((a?:void) => void)=asserter.async();
          const f=() => {
            const f_1=() => {
              const f_2=(a:Error) => {
                asserter.equal(a, null, "Test threw an unexpected asynchronous exception");
                return(((Return_1<void>(void 0))as any)as ((a:AsyncBody<void>) => void));
              };
              const f_3=() => {
                const f_4=(a?) =>(((Return_1<void>(void 0))as any)as ((a:AsyncBody<void>) => void));
                return(((Bind_2<any, any>((((WithTimeout_1<number, ((a:AsyncBody<T0>) => void)>(1000, (asy as ((a:AsyncBody<T0>) => void))))as any)as ((a:AsyncBody<any>) => void)), (_1, _2) =>((((f_4 as any)as ((a:any) => ((a:AsyncBody<any>) => void))))(_1))(_2)))as any)as ((a:AsyncBody<void>) => void));
              };
              return(((TryWith_1<any>((((((Delay_1<any>((_1, _2) =>((((f_3 as any)as ((a?:void) => ((a:AsyncBody<any>) => void))))(_1))(_2)))as any)as ((a:AsyncBody<void>) => void))as any)as ((a:AsyncBody<any>) => void)), (_1, _2) =>((((f_2 as any)as ((a:Error) => ((a:AsyncBody<any>) => void))))(_1))(_2)))as any)as ((a:AsyncBody<void>) => void));
            };
            return(((TryFinally_1<any>((((((Delay_1<any>((_1, _2) =>((((f_1 as any)as ((a?:void) => ((a:AsyncBody<any>) => void))))(_1))(_2)))as any)as ((a:AsyncBody<void>) => void))as any)as ((a:AsyncBody<any>) => void)), () => {
              __done__();
            }))as any)as ((a:AsyncBody<void>) => void));
          };
          Start_1((((((Delay_1<any>((_1, _2) =>((((f as any)as ((a?:void) => ((a:AsyncBody<any>) => void))))(_1))(_2)))as any)as ((a:AsyncBody<void>) => void))as any)as ((a:AsyncBody<void>) => void)), ((null as any)as FSharpOption<CT>));
        }
      }
      catch(e_1){
        asserter.equal(e_1, null, "Test threw an unexpected synchronous exception");
      }
    });
  }
  constructor(run:((a:((a:any) => void)) => void)){
    super();
    this.run=run;
  }
}
class FSharpEvent<T0>extends Object_1 {
  event:Event_2<T0>;
  constructor(){
    super();
    this.event=Event_2.New<T0>(MarkResizable([]));
  }
}
function init_5<T0>(n:number, m:number, f:((a:number, b:number) => T0)):((T0)[])[] {
  const array:((T0)[])[]=create2D_1<T0>(n, m, ((null as any)as T0));
  for(let i=0, _1=n-1|0;i<=_1;i++)for(let j=0, _2=m-1|0;j<=_2;j++)set2D_1<T0>(array, i, j, f(i, j));
  return array;
}
function EncodeList_1<T0>(encEl:((a?:void) => ((a:T0) => any))):((a?:void) => ((a:FSharpList<T0>) => any)) {
  return(u?) =>(l:FSharpList<T0>) => {
    const a:(any)[]=[];
    const e:((a:T0) => any)=encEl();
    iter_4<T0>((x:T0) => {
      a.push(e(x));
    }, l);
    return a;
  };
}
function Id_2<T0>():((a?:void) => ((a:T0) => T0)) {
  return(u?) =>(x:T0) => x;
}
function DecodeList_1<T0>(decEl:((a?:void) => ((a:any) => T0))):((a?:void) => ((a:any) => FSharpList<T0>)) {
  return(u?) =>(a) => {
    const e:((a:any) => T0)=decEl();
    return init_6<T0>(length_3<any>(((((a as any)as (any)[])as any)as any[])), (i:number) => e(get_1<any>(((a as any)as (any)[]), i)));
  };
}
interface Serializer<T0>{
  Encode:((a:T0) => any);
  Decode:((a:any) => T0);
}
interface Valid<T0>{
  $:0;
  $0:T0;
  $1:string;
}
interface Invalid<T0>{
  $:1;
  $0:string;
}
interface Blank<T0>{
  $:2;
  $0:string;
}
type CheckedInput<T0> = (CheckedInput_1<T0> & (Valid<T0> | Invalid<T0> | Blank<T0>))
class CheckedInput_1<T0>{
  static Make<T0>(x:T0):CheckedInput<T0> {
    let c:T0;
    return((CheckedInput_1.Valid<T0>(x, (c=x,toStr_1(c))))as CheckedInput<T0>);
  }
  static Valid<T0>(value:T0, inputText:string):CheckedInput<T0> {
    return Create_6(CheckedInput_1, {
      $:0, 
      $0:value, 
      $1:inputText
    });
  }
  static Blank<T0>(inputText:string):CheckedInput<T0> {
    return Create_6(CheckedInput_1, {$:2, $0:inputText});
  }
  get Input():string {
    return this.$==1?((((this as any)).$0)as string):this.$==2?((((this as any)).$0)as string):((((this as any)).$1)as string);
  }
  static Invalid<T0>(inputText:string):CheckedInput<T0> {
    return Create_6(CheckedInput_1, {$:1, $0:inputText});
  }
  $:number;
  $0;
  $1;
}
interface Empty_1<T0>{
  $:0;
}
interface Cons<T0>{
  $:1;
  $0:T0;
  $1:FSharpList<T0>;
}
type FSharpList<T0> = (FSharpList_1<T0> & (Empty_1<T0> | Cons<T0>))
class FSharpList_1<T0>{
  static Cons<T0>(Head:T0, Tail:FSharpList<T0>):FSharpList<T0> {
    return Create_6(FSharpList_1, {
      $:1, 
      $0:Head, 
      $1:Tail
    });
  }
  static Empty:FSharpList<any>=Create_6(FSharpList_1, {$:0});
  get_Item(x:number):T0 {
    return nth_1<T0>(x, (((this as any)as FSharpList<T0>)as IEnumerable<T0>));
  }
  GetEnumerator():IEnumerator_1<T0> {
    return(((new T_1<FSharpList<T0>, T0>(((this as any)as FSharpList<T0>), ((null as any)as T0), (e:T_1<FSharpList<T0>, T0>) => {
      const m:FSharpList<T0>=e.s;
      return m.$==0?false:(((e as any)).c=(((((m as any)).$0)as T0)as any),((e as any)).s=(((((m as any)).$1)as FSharpList<T0>)as any),true);
    }, (((void 0)as any)as ((a:T_1<FSharpList<T0>, T0>) => void))))as any)as IEnumerator_1<T0>);
  }
  $:number;
  $0;
  $1;
}
const B_1:SelectMultipleExample={$:1};
const A_1:SelectMultipleExample={$:0};
const C_1:SelectMultipleExample={$:2};
interface A_1 {
  $:0;
}
interface B_1 {
  $:1;
}
interface C_1 {
  $:2;
}
type SelectMultipleExample = (A_1 | B_1 | C_1)
function New_15(x:string, y:Rec2):Rec {
  return{x:x, y:y};
}
interface Rec {
  x:string;
  y:Rec2;
}
function New_16(z:string, t:string):Rec2 {
  return{z:z, t:t};
}
interface Rec2 {
  z:string;
  t:string;
}
class Elt_1 extends Doc {
  docNode_1:DocNode;
  updates_1:(() => Snap<void>);
  elt:Element;
  rvUpdates:Updates_1;
  HasClass(cls:string):boolean {
    return(new RegExp("(\\s|^)"+cls+"(\\s|$)")).test((((this.elt)as any)).className);
  }
  GetValue():string {
    return(((this.elt)as any)).value;
  }
  SetValue(v:string):void {
    (((this.elt)as any)).value=(v as any);
  }
  GetText():string {
    return this.elt.textContent;
  }
  ToUpdater():EltUpdater {
    let _1;
    const m:DocNode=this.docNode_1;
    if(m!=null&&m.$==1){
      const _2=Some_1<Element>(this.elt);
      _1=DeleteEmptyFields(({
        Els:[((this.elt)as Node)], 
        Dirty:true, 
        Holes:[], 
        Attrs:[([this.elt, (((((m as any)).$0)as DocElemNode)).Attr]as [Element, Dyn])], 
        Render:void 0, 
        El:(_2 as FSharpOption<Element>)?(((_2 as FSharpOption<Element>)as any)).$0:void 0
      }as {Els:((Node | DocNode))[],Dirty:boolean,Holes:(DocElemNode)[],Attrs:([Element, Dyn])[],Render?:((a:Element) => void),El?:Element}), ["Render", "El"]);
    }
    else _1=m!=null&&m.$==6?((((m as any)).$0)as {Els:((Node | DocNode))[],Dirty:boolean,Holes:(DocElemNode)[],Attrs:([Element, Dyn])[],Render?:((a:Element) => void),El?:Element}):FailWith_1<{Els:((Node | DocNode))[],Dirty:boolean,Holes:(DocElemNode)[],Attrs:([Element, Dyn])[],Render?:((a:Element) => void),El?:Element}>("Invalid docNode in Elt");
    return new EltUpdater(_1, this.updates_1, this.elt, this.rvUpdates, _c_3.Create_1<([number, (() => Snap<void>)])[]>([]));
  }
  static New_1(el:Element, attr_1:Attr_T, children:Doc):Elt_1 {
    const node:DocElemNode=CreateElemNode_1(el, attr_1, children.docNode);
    const rvUpdates:Updates_1=Updates_1.Create(children.updates);
    return new Elt_1(((ElemDoc_1(node))as DocNode), Map2Unit_2(Updates_2(node.Attr), rvUpdates.v), el, rvUpdates);
  }
  static TreeNode(tree:{Els:((Node | DocNode))[],Dirty:boolean,Holes:(DocElemNode)[],Attrs:([Element, Dyn])[],Render?:((a:Element) => void),El?:Element}, updates:(() => Snap<void>)):Elt_1 {
    const rvUpdates:Updates_1=Updates_1.Create(updates);
    const x=map_5<[Element, Dyn], (() => Snap<void>)>((_1:[Element, Dyn]) => Updates_2(_1[1]), tree.Attrs);
    return new Elt_1(((TreeDoc_1(tree))as DocNode), Map2Unit_2(TreeReduce_1<(() => Snap<void>)>(Const_3<void>(void 0), Map2Unit_2, x), rvUpdates.v), (((((get_1<(Node | DocNode)>(tree.Els, 0))as any)as Node)as any)as Element), rvUpdates);
  }
  constructor(docNode:DocNode, updates:(() => Snap<void>), elt:Element, rvUpdates:Updates_1){
    super(docNode, updates);
    this.docNode_1=docNode;
    this.updates_1=updates;
    this.elt=elt;
    this.rvUpdates=rvUpdates;
  }
}
class EltUpdater extends Elt_1 {
  treeNode:{Els:((Node | DocNode))[],Dirty:boolean,Holes:(DocElemNode)[],Attrs:([Element, Dyn])[],Render?:((a:Element) => void),El?:Element};
  holeUpdates:Var<([number, (() => Snap<void>)])[]>;
  origHoles:(DocElemNode)[];
  AddUpdated(doc:Elt_1):void {
    const m:DocNode=doc.docNode;
    if(m!=null&&m.$==1){
      const e=((m as any)).$0;
      this.treeNode.Holes=this.treeNode.Holes.concat([(e as DocElemNode)]);
      const hu:([number, (() => Snap<void>)])[]=this.holeUpdates.Get();
      hu.push(([((e as DocElemNode)).ElKey, doc.updates]as [number, (() => Snap<void>)]));
      this.holeUpdates.Set(hu);
    }
    else FailWith_1<void>("DocUpdater.AddUpdated expects a single element node");
  }
  RemoveUpdated(doc:Elt_1):void {
    const m:DocNode=doc.docNode;
    if(m!=null&&m.$==1){
      const k:number=(((((m as any)).$0)as DocElemNode)).ElKey;
      this.treeNode.Holes=filter_5<DocElemNode>((h:DocElemNode) => h.ElKey!==k, this.treeNode.Holes);
      this.holeUpdates.Set(filter_5<[number, (() => Snap<void>)]>((_1:[number, (() => Snap<void>)]) => _1[0]!==k, this.holeUpdates.Get()));
    }
    else FailWith_1<void>("DocUpdater.RemoveUpdated expects a single element node");
  }
  RemoveAllUpdated():void {
    this.treeNode.Holes=this.origHoles;
    this.holeUpdates.Set([]);
  }
  constructor(treeNode:{Els:((Node | DocNode))[],Dirty:boolean,Holes:(DocElemNode)[],Attrs:([Element, Dyn])[],Render?:((a:Element) => void),El?:Element}, updates:(() => Snap<void>), elt:Element, rvUpdates:Updates_1, holeUpdates:Var<([number, (() => Snap<void>)])[]>){
    const x=holeUpdates.View;
    const m=(t:[number, (() => Snap<void>)]) => t[1];
    const f=(a:([number, (() => Snap<void>)])[]) => map_5<[number, (() => Snap<void>)], (() => Snap<void>)>(m, a);
    const d:(() => Snap<void>)=Const_3<void>(void 0);
    const g=(a:((() => Snap<void>))[]) => TreeReduce_1<(() => Snap<void>)>(d, Map2Unit_2, a);
    super(((TreeDoc_1(treeNode))as DocNode), Map2Unit_2(updates, BindInner_1<([number, (() => Snap<void>)])[], void>((x_1:([number, (() => Snap<void>)])[]) => g(f(x_1)), x)), elt, rvUpdates);
    this.treeNode=treeNode;
    this.holeUpdates=holeUpdates;
    this.origHoles=this.treeNode.Holes;
  }
}
class Attribute extends TemplateHole {
  name:string;
  fillWith:Attr_T;
  get Value():Attr_T {
    return this.fillWith;
  }
  get Name():string {
    return this.name;
  }
  constructor(name:string, fillWith:Attr_T){
    super();
    this.name=name;
    this.fillWith=fillWith;
  }
}
class Event_1 extends TemplateHole {
  name:string;
  fillWith:((a:Element) => ((a:Event) => void));
  get Value():((a:Element) => ((a:Event) => void)) {
    return this.fillWith;
  }
  get Name():string {
    return this.name;
  }
  constructor(name:string, fillWith:((a:Element) => ((a:Event) => void))){
    super();
    this.name=name;
    this.fillWith=fillWith;
  }
}
class VarStr extends TemplateHole {
  name:string;
  fillWith:Var<string>;
  get Name():string {
    return this.name;
  }
  ForTextView():FSharpOption<(() => Snap<string>)> {
    return Some_1(this.fillWith.View);
  }
  AddAttribute(addAttr:((a:Element) => ((a:Attr_T) => void)), el:Element):void {
    (addAttr(el))(Value_1(this.fillWith));
  }
  get AsChoiceView():FSharpChoice<string, (() => Snap<string>)> {
    return((Choice2Of2_1<string, (() => Snap<string>)>(Map_5<string, string>((v:string) => v??"", this.fillWith.View)))as FSharpChoice<string, (() => Snap<string>)>);
  }
  constructor(name:string, fillWith:Var<string>){
    super();
    this.name=name;
    this.fillWith=fillWith;
  }
}
function CreateOption_1<T0>(input:(() => Snap<T0>)):Submitter<FSharpOption<T0>> {
  return new Submitter<FSharpOption<T0>>(Map_5<T0, FSharpOption<T0>>(Some_1, input), null);
}
class Submitter<T0>extends Object_1 {
  input:(() => Snap<T0>);
  u0076ar:Var<void>;
  view:(() => Snap<T0>);
  Trigger():void {
    this.u0076ar.Set(void 0);
  }
  constructor(input:(() => Snap<T0>), init_8:T0){
    super();
    this.input=input;
    this.u0076ar=_c_3.Create();
    this.view=SnapshotOn_2<T0, void>(init_8, this.u0076ar.View, this.input);
  }
}
class ConcreteVar<T0>extends Var<T0>{
  isConst:boolean;
  current:T0;
  snap:Snap<T0>;
  view:(() => Snap<T0>);
  id:number;
  get View():(() => Snap<T0>) {
    return this.view;
  }
  Set(v:T0):void {
    if(this.isConst)((((_1) => _1("WebSharper.UI: invalid attempt to change value of a Var after calling SetFinal"))as any))((s:string) => {
      console.log(s);
    });
    else {
      Obsolete_1<any>(((((this.snap)as ISnap)as any)as Snap<any>));
      this.current=v;
      this.snap=({s:((Ready_1<T0>(v, []))as SnapState<T0>)}as Snap<T0>);
    }
  }
  Get():T0 {
    return this.current;
  }
  Update(f:((a:T0) => T0)):void {
    this.Set(f(this.Get()));
  }
  UpdateMaybe(f:((a:T0) => FSharpOption<T0>)):void {
    const m:FSharpOption<T0>=f(this.Get());
    if(m!=null&&m.$==1)this.Set(((((m as any)).$0)as T0));
  }
  SetFinal(v:T0):void {
    if(this.isConst)((((_1) => _1("WebSharper.UI: invalid attempt to change value of a Var after calling SetFinal"))as any))((s:string) => {
      console.log(s);
    });
    else {
      Obsolete_1<any>(((((this.snap)as ISnap)as any)as Snap<any>));
      this.isConst=true;
      this.current=v;
      this.snap=({s:((Forever_1<T0>(v))as SnapState<T0>)}as Snap<T0>);
    }
  }
  get Id():string {
    return"uinref"+String(this.id);
  }
  constructor(isConst:boolean, initSnap:Snap<T0>, initValue:T0){
    super();
    this.isConst=isConst;
    this.current=initValue;
    this.snap=initSnap;
    this.view=() => this.snap;
    this.id=Int_1();
  }
}
function Map_6<T0, T1>(fn:((a:T0) => T1), sn:Snap<T0>):Snap<T1> {
  const m:SnapState<T0>=sn.s;
  if(m!=null&&m.$==0)return({s:((Forever_1<T1>(fn(((((m as any)).$0)as T0))))as SnapState<T1>)}as Snap<T1>);
  else {
    const res={s:((Waiting_1<T1>([], []))as SnapState<T1>)};
    When_1<T0>(sn, (a:T0) => {
      MarkDone_1<T1, T0>((res as Snap<T1>), sn, fn(a));
    }, ((res as Snap<T1>)as ISnap));
    return(res as Snap<T1>);
  }
}
function Map2_3<T0, T1, T2>(fn:((a:T0, b:T1) => T2), sn1:Snap<T0>, sn2:Snap<T1>):Snap<T2> {
  const _1=sn1.s;
  const _2=sn2.s;
  if(_1!=null&&_1.$==0)return _2!=null&&_2.$==0?({s:((Forever_1<T2>(fn(((((_1 as any)).$0)as T0), ((((_2 as any)).$0)as T1))))as SnapState<T2>)}as Snap<T2>):Map2Opt1_1<T0, T1, T2>(fn, ((((_1 as any)).$0)as T0), sn2);
  else if(_2!=null&&_2.$==0)return Map2Opt2_1<T0, T1, T2>(fn, ((((_2 as any)).$0)as T1), sn1);
  else {
    const res={s:((Waiting_1<T2>([], []))as SnapState<T2>)};
    const cont=(a?) => {
      const m:SnapState<T2>=((res as Snap<T2>)).s;
      if(!(m!=null&&m.$==0||m!=null&&m.$==2)){
        const _3=ValueAndForever_1<T0>(sn1);
        const _4=ValueAndForever_1<T1>(sn2);
        if(_3!=null&&_3.$==1)if(_4!=null&&_4.$==1)if((((((_3 as any)).$0)as [T0, boolean]))[1]&&(((((_4 as any)).$0)as [T1, boolean]))[1])MarkForever_1<T2>((res as Snap<T2>), fn((((((_3 as any)).$0)as [T0, boolean]))[0], (((((_4 as any)).$0)as [T1, boolean]))[0]));
        else MarkReady_1<T2>((res as Snap<T2>), fn((((((_3 as any)).$0)as [T0, boolean]))[0], (((((_4 as any)).$0)as [T1, boolean]))[0]));
      }
    };
    When_1<T0>(sn1, cont, ((res as Snap<T2>)as ISnap));
    When_1<T1>(sn2, cont, ((res as Snap<T2>)as ISnap));
    return(res as Snap<T2>);
  }
}
function Sequence_3<T0>(snaps:IEnumerable<Snap<T0>>):Snap<IEnumerable<T0>> {
  const snaps_1:(Snap<T0>)[]=ofSeq_3<Snap<T0>>(snaps);
  if(snaps_1.length==0)return({s:((Forever_1<IEnumerable<T0>>((([]as any)as IEnumerable<T0>)))as SnapState<IEnumerable<T0>>)}as Snap<IEnumerable<T0>>);
  else {
    const res={s:((Waiting_1<IEnumerable<T0>>([], []))as SnapState<IEnumerable<T0>>)};
    let w=length_3<any>(((snaps_1 as any)as any[]))-1|0;
    const cont=(a?) => {
      if(w===0){
        const vs:(T0)[]=map_5<Snap<T0>, T0>((s:Snap<T0>) => {
          const m:SnapState<T0>=s.s;
          return m!=null&&m.$==0?((((m as any)).$0)as T0):m!=null&&m.$==2?((((m as any)).$0)as T0):FailWith_1<T0>("value not found by View.Sequence");
        }, snaps_1);
        if(forall_4<Snap<T0>>((s:Snap<T0>) => {
          const _1=s.s;
          return _1!=null&&_1.$==0;
        }, snaps_1))MarkForever_1<IEnumerable<T0>>((res as Snap<IEnumerable<T0>>), (vs as IEnumerable<T0>));
        else MarkReady_1<IEnumerable<T0>>((res as Snap<IEnumerable<T0>>), (vs as IEnumerable<T0>));
      }
      else w=w-1|0;
    };
    iter_3<Snap<T0>>((s:Snap<T0>) => {
      When_1<T0>(s, cont, ((res as Snap<IEnumerable<T0>>)as ISnap));
    }, snaps_1);
    return(res as Snap<IEnumerable<T0>>);
  }
}
function Join_3<T0>(snap:Snap<((a?:void) => Snap<T0>)>):Snap<T0> {
  const res={s:((Waiting_1<T0>([], []))as SnapState<T0>)};
  When_1<((a?:void) => Snap<T0>)>(snap, (x:((a?:void) => Snap<T0>)) => {
    const y:Snap<T0>=x();
    When_1<T0>(y, (v:T0) => {
      let _1;
      const _2=y.s;
      if(_2!=null&&_2.$==0){
        const _3=snap.s;
        _1=_3!=null&&_3.$==0;
      }
      else _1=false;
      if(_1)MarkForever_1<T0>((res as Snap<T0>), v);
      else MarkReady_1<T0>((res as Snap<T0>), v);
    }, ((res as Snap<T0>)as ISnap));
  }, ((res as Snap<T0>)as ISnap));
  return(res as Snap<T0>);
}
function CreateForeverAsync_1<T0>(a):Snap<T0> {
  const o={s:((Waiting_1<T0>([], []))as SnapState<T0>)};
  StartTo_1<T0>(a, (v:T0) => {
    MarkForever_1<T0>((o as Snap<T0>), v);
  });
  return(o as Snap<T0>);
}
function MapCachedBy_3<T0, T1>(eq:((a:T0, b:T0) => boolean), prev:[FSharpOption<[T0, T1]>], fn:((a:T0) => T1), sn:Snap<T0>):Snap<T1> {
  return Map_6<T0, T1>((x:T0) => {
    let _1;
    const m:FSharpOption<[T0, T1]>=prev[0];
    if(m!=null&&m.$==1&&(eq(x, (((((m as any)).$0)as [T0, T1]))[0])&&(_1=[(((((m as any)).$0)as [T0, T1]))[0], (((((m as any)).$0)as [T0, T1]))[1]],true)))return _1[1];
    else {
      const y:T1=fn(x);
      prev[0]=((Some_1<[T0, T1]>([x, y]))as FSharpOption<[T0, T1]>);
      return y;
    }
  }, sn);
}
function MapAsync_4<T0, T1>(fn:((a:T0) => any), snap:Snap<T0>):Snap<T1> {
  const res={s:((Waiting_1<T1>([], []))as SnapState<T1>)};
  When_1<T0>(snap, (v:T0) => {
    StartTo_1<T1>(fn(v), (v_1:T1) => {
      MarkDone_1<T1, T0>((res as Snap<T1>), snap, v_1);
    });
  }, ((res as Snap<T1>)as ISnap));
  return(res as Snap<T1>);
}
function SnapshotOn_3<T0, T1>(sn1:Snap<T0>, sn2:Snap<T1>):Snap<T1> {
  const res={s:((Waiting_1<T1>([], []))as SnapState<T1>)};
  const cont=(a?) => {
    const m:SnapState<T1>=((res as Snap<T1>)).s;
    if(!(m!=null&&m.$==0||m!=null&&m.$==2)){
      const _1=ValueAndForever_1<T0>(sn1);
      const _2=ValueAndForever_1<T1>(sn2);
      if(_1!=null&&_1.$==1)_2!=null&&_2.$==1?(((((_1 as any)).$0)as [T0, boolean]))[1]||(((((_2 as any)).$0)as [T1, boolean]))[1]?MarkForever_1<T1>((res as Snap<T1>), (((((_2 as any)).$0)as [T1, boolean]))[0]):MarkReady_1<T1>((res as Snap<T1>), (((((_2 as any)).$0)as [T1, boolean]))[0]):void 0;
    }
  };
  When_1<T0>(sn1, cont, ((res as Snap<T1>)as ISnap));
  WhenReady_1<T1>(sn2, cont);
  return(res as Snap<T1>);
}
function WhenObsolete_1<T0>(snap:Snap<T0>, obs:ISnap):void {
  const m:SnapState<T0>=snap.s;
  if(m==null)Obsolete_1<any>(((obs as any)as Snap<any>));
  else m!=null&&m.$==2?EnqueueSafe_1(((((m as any)).$1)as ((ISnap | ((a?:void) => void)))[]), obs):m!=null&&m.$==3?EnqueueSafe_1(((((m as any)).$1)as ((ISnap | ((a?:void) => void)))[]), obs):void 0;
}
function WhenRun_1<T0>(snap:Snap<T0>, avail:((a:T0) => void), obs:((a?:void) => void)):void {
  const m:SnapState<T0>=snap.s;
  if(m==null)obs();
  else m!=null&&m.$==2?((((((m as any)).$1)as ((ISnap | ((a?:void) => void)))[])).push(obs),avail(((((m as any)).$0)as T0))):m!=null&&m.$==3?((((((m as any)).$0)as (((a:T0) => void))[])).push(avail),(((((m as any)).$1)as ((ISnap | ((a?:void) => void)))[])).push(obs)):avail(((((m as any)).$0)as T0));
}
function WithInit_3<T0>(x:T0, sn:Snap<T0>):Snap<T0> {
  const m:SnapState<T0>=sn.s;
  if(m==null)return sn;
  else if(m!=null&&m.$==2){
    const res={s:((Ready_1<T0>(((((m as any)).$0)as T0), []))as SnapState<T0>)};
    WhenObsolete_1<T0>(sn, ((res as Snap<T0>)as ISnap));
    return(res as Snap<T0>);
  }
  else if(m!=null&&m.$==3){
    const res_1={s:((Ready_1<T0>(x, []))as SnapState<T0>)};
    When_1<T0>(sn, (a?) => {
      Obsolete_1<T0>((res_1 as Snap<T0>));
    }, ((res_1 as Snap<T0>)as ISnap));
    return(res_1 as Snap<T0>);
  }
  else return sn;
}
function WithInitOption_3<T0>(sn:Snap<T0>):Snap<FSharpOption<T0>> {
  const m:SnapState<T0>=sn.s;
  if(m==null)return({s:(null as any)}as Snap<FSharpOption<T0>>);
  else if(m!=null&&m.$==2){
    const res={s:((Ready_1<FSharpOption<T0>>(((Some_1<T0>(((((m as any)).$0)as T0)))as FSharpOption<T0>), []))as SnapState<FSharpOption<T0>>)};
    WhenObsolete_1<T0>(sn, ((res as Snap<FSharpOption<T0>>)as ISnap));
    return(res as Snap<FSharpOption<T0>>);
  }
  else if(m!=null&&m.$==3){
    const res_1={s:((Ready_1<FSharpOption<T0>>(null, []))as SnapState<FSharpOption<T0>>)};
    When_1<T0>(sn, (a?) => {
      Obsolete_1<FSharpOption<T0>>((res_1 as Snap<FSharpOption<T0>>));
    }, ((res_1 as Snap<FSharpOption<T0>>)as ISnap));
    return(res_1 as Snap<FSharpOption<T0>>);
  }
  else return({s:((Forever_1<FSharpOption<T0>>(((Some_1<T0>(((((m as any)).$0)as T0)))as FSharpOption<T0>)))as SnapState<FSharpOption<T0>>)}as Snap<FSharpOption<T0>>);
}
function WhenObsoleteRun_1<T0>(snap:Snap<T0>, obs:((a?:void) => void)):void {
  const m:SnapState<T0>=snap.s;
  if(m==null)obs();
  else m!=null&&m.$==2?(((((m as any)).$1)as ((ISnap | ((a?:void) => void)))[])).push(obs):m!=null&&m.$==3?(((((m as any)).$1)as ((ISnap | ((a?:void) => void)))[])).push(obs):void 0;
}
function When_1<T0>(snap:Snap<T0>, avail:((a:T0) => void), obs:ISnap):void {
  const m:SnapState<T0>=snap.s;
  if(m==null)Obsolete_1<any>(((obs as any)as Snap<any>));
  else m!=null&&m.$==2?(EnqueueSafe_1(((((m as any)).$1)as ((ISnap | ((a?:void) => void)))[]), obs),avail(((((m as any)).$0)as T0))):m!=null&&m.$==3?((((((m as any)).$0)as (((a:T0) => void))[])).push(avail),EnqueueSafe_1(((((m as any)).$1)as ((ISnap | ((a?:void) => void)))[]), obs)):avail(((((m as any)).$0)as T0));
}
function MarkDone_1<T0, T1>(res:Snap<T0>, sn:Snap<T1>, v:T0):void {
  const _1=sn.s;
  if(_1!=null&&_1.$==0)MarkForever_1<T0>(res, v);
  else MarkReady_1<T0>(res, v);
}
function Map2Opt1_1<T0, T1, T2>(fn:((a:T0, b:T1) => T2), x:T0, sn2:Snap<T1>):Snap<T2> {
  return Map_6<T1, T2>((y:T1) => fn(x, y), sn2);
}
function Map2Opt2_1<T0, T1, T2>(fn:((a:T0, b:T1) => T2), y:T1, sn1:Snap<T0>):Snap<T2> {
  return Map_6<T0, T2>((x:T0) => fn(x, y), sn1);
}
function ValueAndForever_1<T0>(snap:Snap<T0>):FSharpOption<[T0, boolean]> {
  const m:SnapState<T0>=snap.s;
  return m!=null&&m.$==0?((Some_1<[T0, boolean]>([((((m as any)).$0)as T0), true]))as FSharpOption<[T0, boolean]>):m!=null&&m.$==2?((Some_1<[T0, boolean]>([((((m as any)).$0)as T0), false]))as FSharpOption<[T0, boolean]>):null;
}
function MarkForever_1<T0>(sn:Snap<T0>, v:T0):void {
  const m:SnapState<T0>=sn.s;
  if(m!=null&&m.$==3){
    sn.s=((Forever_1<T0>(v))as SnapState<T0>);
    const qa=((m as any)).$0;
    for(let i=0, _1=length_3<any>((((qa as (((a:T0) => void))[])as any)as any[]))-1|0;i<=_1;i++)(get_1<((a:T0) => void)>((qa as (((a:T0) => void))[]), i))(v);
  }
}
function MarkReady_1<T0>(sn:Snap<T0>, v:T0):void {
  const m:SnapState<T0>=sn.s;
  if(m!=null&&m.$==3){
    sn.s=((Ready_1<T0>(v, ((((m as any)).$1)as ((ISnap | ((a?:void) => void)))[])))as SnapState<T0>);
    const qa=((m as any)).$0;
    for(let i=0, _1=length_3<any>((((qa as (((a:T0) => void))[])as any)as any[]))-1|0;i<=_1;i++)(get_1<((a:T0) => void)>((qa as (((a:T0) => void))[]), i))(v);
  }
}
function JoinInner_3<T0>(snap:Snap<((a?:void) => Snap<T0>)>):Snap<T0> {
  const res={s:((Waiting_1<T0>([], []))as SnapState<T0>)};
  When_1<((a?:void) => Snap<T0>)>(snap, (x:((a?:void) => Snap<T0>)) => {
    const y:Snap<T0>=x();
    When_1<T0>(y, (v:T0) => {
      let _1;
      const _2=y.s;
      if(_2!=null&&_2.$==0){
        const _3=snap.s;
        _1=_3!=null&&_3.$==0;
      }
      else _1=false;
      if(_1)MarkForever_1<T0>((res as Snap<T0>), v);
      else MarkReady_1<T0>((res as Snap<T0>), v);
    }, ((res as Snap<T0>)as ISnap));
    WhenObsolete_1<((a?:void) => Snap<T0>)>(snap, (y as ISnap));
  }, ((res as Snap<T0>)as ISnap));
  return(res as Snap<T0>);
}
function WhenReady_1<T0>(snap:Snap<T0>, avail:((a:T0) => void)):void {
  let _1;
  const m:SnapState<T0>=snap.s;
  switch(m!=null&&m.$==2?(_1=((((m as any)).$0)as T0),0):m==null?1:m!=null&&m.$==3?2:(_1=((((m as any)).$0)as T0),0)){
    case 0:
      avail(_1);
      break;
    case 1:
      break;
    case 2:
      (((((m as any)).$0)as (((a:T0) => void))[])).push(avail);
      break;
  }
}
function EnqueueSafe_1(q:((ISnap | ((a?:void) => void)))[], x:(ISnap | ((a?:void) => void))):void {
  q.push(x);
  if(q.length%20===0){
    const qcopy:((ISnap | ((a?:void) => void)))[]=q.slice(0);
    Clear_1((q as any));
    for(let i=0, _1=length_3<any>(((qcopy as any)as any[]))-1|0;i<=_1;i++){
      const o=get_1<(ISnap | ((a?:void) => void))>(qcopy, i);
      if(typeof o=="object")(((sn:ISnap) => {
        if(((sn as any)).s)q.push(sn);
      })(o));
      else(((f:((a?:void) => void)) => {
        q.push(f);
      })(o));
    }
  }
}
function Map2Unit_3(sn1:Snap<void>, sn2:Snap<void>):Snap<void> {
  const _1=sn1.s;
  const _2=sn2.s;
  if(_1!=null&&_1.$==0)return _2!=null&&_2.$==0?({s:((Forever_1<void>(void 0))as SnapState<void>)}as Snap<void>):sn2;
  else if(_2!=null&&_2.$==0)return sn1;
  else {
    const res={s:((Waiting_1<void>([], []))as SnapState<void>)};
    const cont=() => {
      const m:SnapState<void>=((res as Snap<void>)).s;
      if(!(m!=null&&m.$==0||m!=null&&m.$==2)){
        const _3=ValueAndForever_1<void>(sn1);
        const _4=ValueAndForever_1<void>(sn2);
        if(_3!=null&&_3.$==1)if(_4!=null&&_4.$==1)if((((((_3 as any)).$0)as [void, boolean]))[1]&&(((((_4 as any)).$0)as [void, boolean]))[1])MarkForever_1<void>((res as Snap<void>), void 0);
        else MarkReady_1<void>((res as Snap<void>), void 0);
      }
    };
    When_1<void>(sn1, cont, ((res as Snap<void>)as ISnap));
    When_1<void>(sn2, cont, ((res as Snap<void>)as ISnap));
    return(res as Snap<void>);
  }
}
function Copy_1<T0>(sn:Snap<T0>):Snap<T0> {
  const m:SnapState<T0>=sn.s;
  if(m==null)return sn;
  else if(m!=null&&m.$==2){
    const res={s:((Ready_1<T0>(((((m as any)).$0)as T0), []))as SnapState<T0>)};
    WhenObsolete_1<T0>(sn, ((res as Snap<T0>)as ISnap));
    return(res as Snap<T0>);
  }
  else if(m!=null&&m.$==3){
    const res_1={s:((Waiting_1<T0>([], []))as SnapState<T0>)};
    When_1<T0>(sn, (v:T0) => {
      MarkDone_1<T0, T0>((res_1 as Snap<T0>), sn, v);
    }, ((res_1 as Snap<T0>)as ISnap));
    return(res_1 as Snap<T0>);
  }
  else return sn;
}
function Map3_3<T0, T1, T2, T3>(fn:((a:T0, b:T1, c:T2) => T3), sn1:Snap<T0>, sn2:Snap<T1>, sn3:Snap<T2>):Snap<T3> {
  const _1=sn1.s;
  const _2=sn2.s;
  const _3=sn3.s;
  if(_1!=null&&_1.$==0)return _2!=null&&_2.$==0?_3!=null&&_3.$==0?({s:((Forever_1<T3>(fn(((((_1 as any)).$0)as T0), ((((_2 as any)).$0)as T1), ((((_3 as any)).$0)as T2))))as SnapState<T3>)}as Snap<T3>):Map3Opt1_1<T0, T1, T2, T3>(fn, ((((_1 as any)).$0)as T0), ((((_2 as any)).$0)as T1), sn3):_3!=null&&_3.$==0?Map3Opt2_1<T0, T1, T2, T3>(fn, ((((_1 as any)).$0)as T0), ((((_3 as any)).$0)as T2), sn2):Map3Opt3_1<T0, T1, T2, T3>(fn, ((((_1 as any)).$0)as T0), sn2, sn3);
  else if(_2!=null&&_2.$==0)return _3!=null&&_3.$==0?Map3Opt4_1<T0, T1, T2, T3>(fn, ((((_2 as any)).$0)as T1), ((((_3 as any)).$0)as T2), sn1):Map3Opt5_1<T0, T1, T2, T3>(fn, ((((_2 as any)).$0)as T1), sn1, sn3);
  else if(_3!=null&&_3.$==0)return Map3Opt6_1<T0, T1, T2, T3>(fn, ((((_3 as any)).$0)as T2), sn1, sn2);
  else {
    const res={s:((Waiting_1<T3>([], []))as SnapState<T3>)};
    const cont=(a?) => {
      const m:SnapState<T3>=((res as Snap<T3>)).s;
      if(!(m!=null&&m.$==0||m!=null&&m.$==2)){
        const _4=ValueAndForever_1<T0>(sn1);
        const _5=ValueAndForever_1<T1>(sn2);
        const _6=ValueAndForever_1<T2>(sn3);
        if(_4!=null&&_4.$==1)if(_5!=null&&_5.$==1)if(_6!=null&&_6.$==1)if((((((_4 as any)).$0)as [T0, boolean]))[1]&&(((((_5 as any)).$0)as [T1, boolean]))[1]&&(((((_6 as any)).$0)as [T2, boolean]))[1])MarkForever_1<T3>((res as Snap<T3>), fn((((((_4 as any)).$0)as [T0, boolean]))[0], (((((_5 as any)).$0)as [T1, boolean]))[0], (((((_6 as any)).$0)as [T2, boolean]))[0]));
        else MarkReady_1<T3>((res as Snap<T3>), fn((((((_4 as any)).$0)as [T0, boolean]))[0], (((((_5 as any)).$0)as [T1, boolean]))[0], (((((_6 as any)).$0)as [T2, boolean]))[0]));
      }
    };
    When_1<T0>(sn1, cont, ((res as Snap<T3>)as ISnap));
    When_1<T1>(sn2, cont, ((res as Snap<T3>)as ISnap));
    When_1<T2>(sn3, cont, ((res as Snap<T3>)as ISnap));
    return(res as Snap<T3>);
  }
}
function Map3Opt1_1<T0, T1, T2, T3>(fn:((a:T0, b:T1, c:T2) => T3), x:T0, y:T1, sn3:Snap<T2>):Snap<T3> {
  return Map_6<T2, T3>((z:T2) => fn(x, y, z), sn3);
}
function Map3Opt2_1<T0, T1, T2, T3>(fn:((a:T0, b:T1, c:T2) => T3), x:T0, z:T2, sn2:Snap<T1>):Snap<T3> {
  return Map_6<T1, T3>((y:T1) => fn(x, y, z), sn2);
}
function Map3Opt3_1<T0, T1, T2, T3>(fn:((a:T0, b:T1, c:T2) => T3), x:T0, sn2:Snap<T1>, sn3:Snap<T2>):Snap<T3> {
  return Map2_3<T1, T2, T3>((_1, _2) => fn(x, _1, _2), sn2, sn3);
}
function Map3Opt4_1<T0, T1, T2, T3>(fn:((a:T0, b:T1, c:T2) => T3), y:T1, z:T2, sn1:Snap<T0>):Snap<T3> {
  return Map_6<T0, T3>((x:T0) => fn(x, y, z), sn1);
}
function Map3Opt5_1<T0, T1, T2, T3>(fn:((a:T0, b:T1, c:T2) => T3), y:T1, sn1:Snap<T0>, sn3:Snap<T2>):Snap<T3> {
  return Map2_3<T0, T2, T3>((_1, _2) => fn(_1, y, _2), sn1, sn3);
}
function Map3Opt6_1<T0, T1, T2, T3>(fn:((a:T0, b:T1, c:T2) => T3), z:T2, sn1:Snap<T0>, sn2:Snap<T1>):Snap<T3> {
  return Map2_3<T0, T1, T3>((_1, _2) => fn(_1, _2, z), sn1, sn2);
}
function Trim_1(s:string):string {
  return s.replace(new RegExp("^\\s+"), "").replace(new RegExp("\\s+$"), "");
}
function SubstringChecked_1(s:string, ix:number, ct:number):string {
  if(ix<0||ct<0||(ix+ct|0)>s.length)throw((new ArgumentOutOfRangeException("New_2", "length"))as Error);
  return Substring_1(s, ix, ct);
}
function Substring_1(s:string, ix:number, ct:number):string {
  return s.substr(ix, ct);
}
function concat_1(separator:string, strings:IEnumerable<string>):string {
  return ofSeq_3<string>(strings).join(separator);
}
function SplitChars_1(s:string, sep:string[], opts):string[] {
  return Split_1(s, new RegExp("["+RegexEscape_1(sep.join(""))+"]"), opts);
}
function StartsWith_1(t:string, s:string):boolean {
  return t.substring(0, s.length)==s;
}
function Split_1(s:string, pat, opts):string[] {
  return(opts&1)!==0?filter_5<string>((x:string) => x!=="", (opts&2)!==0?map_5<string, string>((x:string) => Trim_1(((x as any)as string)), SplitWith_1(s, pat)):SplitWith_1(s, pat)):(opts&2)!==0?map_5<string, string>((x:string) => Trim_1(((x as any)as string)), SplitWith_1(s, pat)):SplitWith_1(s, pat);
}
function RegexEscape_1(s:string):string {
  return s.replace(new RegExp("[-\\/\\\\^$*+?.()|[\\]{}]", "g"), "\\$&");
}
function SplitWith_1(str:string, pat):string[] {
  return str.split(pat);
}
function forall_5(f:((a:string) => boolean), s:string):boolean {
  return forall_3<string>(f, ((protect_1(s))as IEnumerable<string>));
}
function protect_1(s:string):string {
  return s==null?"":s;
}
function InMemory_1<T0>(init_8:(T0)[]):Storage<T0> {
  return((new ArrayStorage<T0>(init_8))as Storage<T0>);
}
function exists_4<T0>(f:((a:T0) => boolean), x:(T0)[]):boolean {
  let e:boolean=false;
  let i:number=0;
  const l:number=length_3<any>(((x as any)as any[]));
  while(!e&&i<l)
    if(f(x[i]))e=true;
    else i=i+1|0;
  return e;
}
function tryFindIndex_2<T0>(f:((a:T0) => boolean), arr:(T0)[]):FSharpOption<number> {
  let res:FSharpOption<number>=null;
  let i:number=0;
  while(i<arr.length&&res==null)
    {
      f(arr[i])?res=((Some_1<number>(i))as FSharpOption<number>):void 0;
      i=i+1|0;
    }
  return res;
}
function ofList_1<T0>(xs:FSharpList<T0>):(T0)[] {
  const q:(T0)[]=[];
  let l:FSharpList<T0>=xs;
  while(!(l.$==0))
    {
      ((q as any)).push(((head_3<T0>(((l as any)as FSharpList<T0>)))as any));
      l=tail_1<T0>(((l as any)as FSharpList<T0>));
    }
  return q;
}
function sortInPlace_1<T0>(arr:(T0)[]):void {
  mapInPlace_3<[T0, number], T0>((t:[T0, number]) => t[0], mapiInPlace_1<T0, [T0, number]>((_1, _2) =>[_2, _1], arr).sort(Compare_1));
}
function filter_5<T0>(f:((a:T0) => boolean), arr:(T0)[]):(T0)[] {
  const r:(T0)[]=[];
  for(let i=0, _1=arr.length-1|0;i<=_1;i++)if(f(arr[i]))((r as any)).push(((arr[i])as any));
  return r;
}
function ofSeq_3<T0>(xs:IEnumerable<T0>):(T0)[] {
  if(xs instanceof Array)return(((xs as any)as (T0)[])).slice();
  else if(xs instanceof FSharpList_1)return ofList_1<T0>(((xs as any)as FSharpList<T0>));
  else {
    const q:(T0)[]=[];
    const o:IEnumerator_1<T0>=Get_2<T0>(xs);
    try {
      while(o.MoveNext())
        ((q as any)).push(((o.Current)as any));
      return q;
    }
    finally {
      if(typeof(o as any)=="object"&&isIDisposable_1((o as any)))(((o as any)as IDisposable)).Dispose();
    }
  }
}
function iter_3<T0>(f:((a:T0) => void), arr:(T0)[]):void {
  for(let i=0, _1=arr.length-1|0;i<=_1;i++)f(arr[i]);
}
function map_5<T0, T1>(f:((a:T0) => T1), arr:(T0)[]):(T1)[] {
  const r:(T1)[]=new Array(arr.length);
  for(let i=0, _1=arr.length-1|0;i<=_1;i++)r[i]=f(arr[i]);
  return r;
}
function forall_4<T0>(f:((a:T0) => boolean), x:(T0)[]):boolean {
  let a:boolean=true;
  let i:number=0;
  const l:number=length_3<any>(((x as any)as any[]));
  while(a&&i<l)
    if(f(x[i]))i=i+1|0;
    else a=false;
  return a;
}
function tryPick_1<T0, T1>(f:((a:T0) => FSharpOption<T1>), arr:(T0)[]):FSharpOption<T1> {
  let res:FSharpOption<T1>=null;
  let i:number=0;
  while(i<arr.length&&res==null)
    {
      const m:FSharpOption<T1>=f(arr[i]);
      if(m!=null&&m.$==1)res=m;
      i=i+1|0;
    }
  return res;
}
function init_7<T0>(size:number, f:((a:number) => T0)):(T0)[] {
  if(size<0)throw((new ArgumentException("New_2", "The input must be non-negative."))as Error);
  const r:(T0)[]=new Array(size);
  for(let i=0, _1=size-1|0;i<=_1;i++)r[i]=f(i);
  return r;
}
function create_1<T0>(size:number, value:T0):(T0)[] {
  const r:(T0)[]=new Array(size);
  for(let i=0, _1=size-1|0;i<=_1;i++)r[i]=value;
  return r;
}
function foldBack_1<T0, T1>(f:((a:T0, b:T1) => T1), arr:(T0)[], zero:T1):T1 {
  let acc:T1=zero;
  const len:number=arr.length;
  for(let i=1, _1=len;i<=_1;i++)acc=f(arr[len-i|0], acc);
  return acc;
}
function pick_1<T0, T1>(f:((a:T0) => FSharpOption<T1>), arr:(T0)[]):T1 {
  const m:FSharpOption<T1>=tryPick_1<T0, T1>(f, arr);
  if(m==null)throw((new KeyNotFoundException("New_1"))as Error);
  else return((((m as any)).$0)as T1);
}
function choose_1<T0, T1>(f:((a:T0) => FSharpOption<T1>), arr:(T0)[]):(T1)[] {
  const q:(T1)[]=[];
  for(let i=0, _1=arr.length-1|0;i<=_1;i++){
    const m:FSharpOption<T1>=f(arr[i]);
    if(m==null){ }
    else((q as any)).push((((((m as any)).$0)as T1)as any));
  }
  return q;
}
function Get_2<T0>(x:IEnumerable<T0>):IEnumerator_1<T0> {
  return x instanceof Array?ArrayEnumerator_1<T0>(((x as any)as (any)[])):Equals_1<any>(typeof(x as any), "string")?StringEnumerator_1<T0>(((x as any)as string)):((((x as any)as IEnumerable<T0>)as any)).GetEnumerator();
}
function ArrayEnumerator_1<T0>(s:(any)[]):IEnumerator_1<T0> {
  return(((new T_1<number, T0>(0, ((null as any)as T0), (e:T_1<number, T0>) => {
    const i:number=e.s;
    return i<length_3<any>(((s as any)as any[]))&&(((e as any)).c=((((get_1<any>(s, i))as any)as T0)as any),((e as any)).s=((i+1|0)as any),true);
  }, (((void 0)as any)as ((a:T_1<number, T0>) => void))))as any)as IEnumerator_1<T0>);
}
function StringEnumerator_1<T0>(s:string):IEnumerator_1<T0> {
  return(((new T_1<number, T0>(0, ((null as any)as T0), (e:T_1<number, T0>) => {
    const i:number=e.s;
    return i<s.length&&(((e as any)).c=((((s[i])as any)as T0)as any),((e as any)).s=((i+1|0)as any),true);
  }, (((void 0)as any)as ((a:T_1<number, T0>) => void))))as any)as IEnumerator_1<T0>);
}
function Get0_1(x:IEnumerable_1):IEnumerator {
  return x instanceof Array?(((ArrayEnumerator_1<any>(((x as any)as (any)[])))as any)as IEnumerator):Equals_1<any>(typeof(x as any), "string")?(((StringEnumerator_1<any>(((x as any)as string)))as any)as IEnumerator):"GetEnumerator0"in(x as any)?((((x as any)as IEnumerable_1)as any)).GetEnumerator0():((((((x as any)as IEnumerable<any>)as any)).GetEnumerator())as IEnumerator);
}
class T_1<T0, T1>extends Object_1 {
  s:T0;
  c:T1;
  n:((a:T_1<T0, T1>) => boolean);
  d:((a:T_1<T0, T1>) => void);
  e:number;
  MoveNext():boolean {
    const m:boolean=this.n(this);
    this.e=m?1:2;
    return m;
  }
  get Current():T1 {
    return this.e===1?this.c:this.e===0?FailWith_1<T1>("Enumeration has not started. Call MoveNext."):FailWith_1<T1>("Enumeration already finished.");
  }
  Dispose():void {
    if((((this.d)as any)as boolean))this.d(this);
  }
  constructor(s:T0, c:T1, n:((a:T_1<T0, T1>) => boolean), d:((a:T_1<T0, T1>) => void)){
    super();
    this.s=s;
    this.c=c;
    this.n=n;
    this.d=d;
    this.e=0;
  }
}
function CubicInOut_1():Easing {
  return _c_7.CubicInOut;
}
interface DoubleInterpolation_DoubleInterpolation {
  $:0;
}
type DoubleInterpolation = (DoubleInterpolation_1 & (DoubleInterpolation_DoubleInterpolation))
class DoubleInterpolation_1 {
  static DoubleInterpolation:DoubleInterpolation=Create_6(DoubleInterpolation_1, {$:0});
  Interpolate(t:number, x:number, y:number):number {
    return x+t*(y-x);
  }
  $:number;
}
class Trans<T0>extends Object_1 {
  change:((a:T0, b:T0) => {Compute:((a:number) => T0),Duration:number});
  enter:((a:T0) => {Compute:((a:number) => T0),Duration:number});
  exit:((a:T0) => {Compute:((a:number) => T0),Duration:number});
  flags:number;
  Copy(change:FSharpOption<((a:T0) => ((a:T0) => {Compute:((a:number) => T0),Duration:number}))>, enter:FSharpOption<((a:T0) => {Compute:((a:number) => T0),Duration:number})>, exit:FSharpOption<((a:T0) => {Compute:((a:number) => T0),Duration:number})>, flags:FSharpOption<number>):Trans<T0> {
    const ch:((a:T0) => ((a:T0) => {Compute:((a:number) => T0),Duration:number}))=change==null?(_1) =>(_2) => this.TChange(_1, _2):((((change as any)).$0)as ((a:T0) => ((a:T0) => {Compute:((a:number) => T0),Duration:number})));
    const d=this.TEnter;
    const d_1=this.TExit;
    const d_2=this.TFlags;
    return new Trans<T0>("New", (a:T0, a_1:T0) =>(ch(a))(a_1), enter==null?d:((((enter as any)).$0)as ((a:T0) => {Compute:((a:number) => T0),Duration:number})), exit==null?d_1:((((exit as any)).$0)as ((a:T0) => {Compute:((a:number) => T0),Duration:number})), flags==null?d_2:((((flags as any)).$0)as number));
  }
  get TFlags():number {
    return this.flags;
  }
  get TExit():((a:T0) => {Compute:((a:number) => T0),Duration:number}) {
    return this.exit;
  }
  get TEnter():((a:T0) => {Compute:((a:number) => T0),Duration:number}) {
    return this.enter;
  }
  TChange(x:T0, y:T0):{Compute:((a:number) => T0),Duration:number} {
    return this.change(x, y);
  }
  static New_2<T0>(ch:((a:T0, b:T0) => {Compute:((a:number) => T0),Duration:number})):Trans<T0> {
    return new Trans<T0>("New_2", ch);
  }
  static New<T0>(change:((a:T0, b:T0) => {Compute:((a:number) => T0),Duration:number}), enter:((a:T0) => {Compute:((a:number) => T0),Duration:number}), exit:((a:T0) => {Compute:((a:number) => T0),Duration:number}), flags:number):Trans<T0> {
    return new Trans<T0>("New", change, enter, exit, flags);
  }
  constructor(i:"New_2", ch:((a:T0, b:T0) => {Compute:((a:number) => T0),Duration:number}))
  constructor(i:"New", change:((a:T0, b:T0) => {Compute:((a:number) => T0),Duration:number}), enter:((a:T0) => {Compute:((a:number) => T0),Duration:number}), exit:((a:T0) => {Compute:((a:number) => T0),Duration:number}), flags:number)
  constructor(i, _1?, _2?, _3?, _4?){
    let ch;
    if(i=="New_2"){
      ch=_1;
      i="New";
      _1=ch;
      _2=Const_4;
      _3=Const_4;
      _4=1;
    }
    const change=_1;
    const enter=_2;
    const exit=_3;
    const flags=_4;
    super();
    this.change=change;
    this.enter=enter;
    this.exit=exit;
    this.flags=flags;
  }
}
function Id_3():string {
  set_counter_1(counter_1()+1|0);
  return"uid"+String(counter_1());
}
function Int_1():number {
  set_counter_1(counter_1()+1|0);
  return counter_1();
}
function set_counter_1(_1:number):void {
  _c_9.counter=_1;
}
function counter_1():number {
  return _c_9.counter;
}
function TryParse_3(s:string, r:(any | any)):boolean {
  return TryParse_4<number>(s, -2147483648, 2147483647, r);
}
let _c_5=Lazy((_i) => {
  class $StartupCode_Templates_1 {
    static {
      _c_5=((_i(this))as any);
    }
    static RenderedFullDocTemplate:FSharpOption<Doc>;
    static TextHoleRE:string;
    static GlobalHoles:Dictionary<string, TemplateHole>;
    static LocalTemplatesLoaded:boolean;
    static LoadedTemplates:Dictionary<string, Dictionary<string, Element>>;
    static {
      this.LoadedTemplates=new Dictionary<string, Dictionary<string, Element>>("New");
      this.LocalTemplatesLoaded=false;
      this.GlobalHoles=new Dictionary<string, TemplateHole>("New");
      this.TextHoleRE="\\${([^}]+)}";
      this.RenderedFullDocTemplate=null;
    }
  }
  return $StartupCode_Templates_1;
});
type _c_5 = InstanceType<typeof _c_5>
type $StartupCode_Templates = InstanceType<typeof _c_5>
class HashSet<T0>extends Object_1 {
  equals:((a:T0, b:T0) => boolean);
  hash:((a:T0) => number);
  data;
  count:number;
  SAdd(item:T0):boolean {
    return this.add(item);
  }
  Contains(item:T0):boolean {
    const arr:(T0)[]=this.data.get(this.hash(item));
    return arr==null?false:this.arrContains(item, arr);
  }
  add(item:T0):boolean {
    const h:number=this.hash(item);
    const arr:(T0)[]=this.data.get(h);
    return arr==null?(this.data.set(h, (([item]as any)as (any)[])),this.count=this.count+1|0,true):this.arrContains(item, arr)?false:(arr.push(item),this.count=this.count+1|0,true);
  }
  arrContains(item:T0, arr:(T0)[]):boolean {
    let c:boolean=true;
    let i:number=0;
    const l:number=arr.length;
    while(c&&i<l)
      if(this.equals.apply(null, [arr[i], item]))c=false;
      else i=i+1|0;
    return!c;
  }
  GetEnumerator(){
    const m=this.data;
    return((Get_2<T0>((((((Array.prototype.concat.apply([], Array.from(m.values())))as any)as IEnumerable<T0>)as any)as IEnumerable<T0>)))as any);
  }
  ExceptWith(xs:IEnumerable<T0>):void {
    const e:IEnumerator_1<T0>=Get_2<T0>(((xs as any)as IEnumerable<T0>));
    try {
      while(e.MoveNext())
        this.Remove(e.Current);
    }
    finally {
      if(typeof(e as any)=="object"&&isIDisposable_1((e as any)))(((e as any)as IDisposable)).Dispose();
    }
  }
  get Count():number {
    return this.count;
  }
  IntersectWith(xs:IEnumerable<T0>):void {
    const other:HashSet<T0>=new HashSet<T0>("New_4", xs, this.equals, this.hash);
    const m=this.data;
    const all:(T0)[]=Array.prototype.concat.apply([], Array.from(m.values()));
    for(let i=0, _1=all.length-1|0;i<=_1;i++){
      const item:T0=all[i];
      if(!other.Contains(item))this.Remove(item);
    }
  }
  Remove(item:T0):boolean {
    const h:number=this.hash(item);
    const arr:(T0)[]=this.data.get(h);
    return arr==null?false:this.arrRemove(item, arr)&&(this.count=this.count-1|0,arr.length===0?this.data["delete"](h):void 0,true);
  }
  CopyTo(arr:(T0)[], index:number):void {
    const m=this.data;
    const all:(T0)[]=Array.prototype.concat.apply([], Array.from(m.values()));
    for(let i=0, _1=all.length-1|0;i<=_1;i++)set_1<T0>(arr, i+index|0, all[i]);
  }
  arrRemove(item:T0, arr:(T0)[]):boolean {
    let c:boolean=true;
    let i:number=0;
    const l:number=arr.length;
    while(c&&i<l)
      if(this.equals.apply(null, [arr[i], item])){
        arr.splice(i, 1);
        c=false;
      }
      else i=i+1|0;
    return!c;
  }
  static New<T0>():HashSet<T0> {
    return new HashSet<T0>("New");
  }
  static New_1<T0>(init_8:IEnumerable<T0>):HashSet<T0> {
    return new HashSet<T0>("New_1", init_8);
  }
  constructor(i:"New")
  constructor(i:"New_1", init_8:IEnumerable<T0>)
  constructor(i:"New_4", init_8:IEnumerable<T0>, equals:((a:T0, b:T0) => boolean), hash:((a:T0) => number))
  constructor(i, _1?, _2?, _3?){
    if(i=="New"){
      i="New_4";
      _1=(([]as any)as IEnumerable<T0>);
      _2=Equals_1;
      _3=Hash_1;
    }
    let init_8;
    if(i=="New_1"){
      init_8=_1;
      i="New_4";
      _1=init_8;
      _2=Equals_1;
      _3=Hash_1;
    }
    const init_9=_1;
    const equals=_2;
    const hash=_3;
    super();
    this.equals=equals;
    this.hash=hash;
    this.data=new Map();
    this.count=0;
    const e:IEnumerator_1<T0>=Get_2<T0>(((init_9 as any)as IEnumerable<T0>));
    try {
      while(e.MoveNext())
        this.add(e.Current);
    }
    finally {
      if(typeof(e as any)=="object"&&isIDisposable_1((e as any)))(((e as any)as IDisposable)).Dispose();
    }
  }
}
function TextDoc_1(Item:{Text:Text,Dirty:boolean,Value:string}):DocNode {
  return{$:4, $0:Item};
}
function TextNodeDoc_1(Item:Text):DocNode {
  return{$:5, $0:Item};
}
function AppendDoc_1(Item1:DocNode, Item2:DocNode):DocNode {
  return{
    $:0, 
    $0:Item1, 
    $1:Item2
  };
}
function EmbedDoc_1(Item:{Current:DocNode,Dirty:boolean}):DocNode {
  return{$:2, $0:Item};
}
function TreeDoc_1(Item:{Els:((Node | DocNode))[],Dirty:boolean,Holes:(DocElemNode)[],Attrs:([Element, Dyn])[],Render?:((a:Element) => void),El?:Element}):DocNode {
  return{$:6, $0:Item};
}
function ElemDoc_1(Item:DocElemNode):DocNode {
  return{$:1, $0:Item};
}
interface AppendDoc_1 {
  $:0;
  $0:DocNode;
  $1:DocNode;
}
interface ElemDoc_1 {
  $:1;
  $0:DocElemNode;
}
interface EmbedDoc_1 {
  $:2;
  $0:{Current:DocNode,Dirty:boolean};
}
interface TextDoc_1 {
  $:4;
  $0:{Text:Text,Dirty:boolean,Value:string};
}
interface TextNodeDoc_1 {
  $:5;
  $0:Text;
}
interface TreeDoc_1 {
  $:6;
  $0:{Els:((Node | DocNode))[],Dirty:boolean,Holes:(DocElemNode)[],Attrs:([Element, Dyn])[],Render?:((a:Element) => void),El?:Element};
}
type DocNode = (AppendDoc_1 | ElemDoc_1 | EmbedDoc_1 | null | TextDoc_1 | TextNodeDoc_1 | TreeDoc_1)
class Exception extends Object_1 { }
function LinkElement_1(el:Element, children:DocNode):void {
  InsertDoc_1(el, children, null);
}
function CreateTextNode_1():{Text:Text,Dirty:boolean,Value:string} {
  return({
    Text:globalThis.document.createTextNode(""), 
    Dirty:false, 
    Value:""
  }as {Text:Text,Dirty:boolean,Value:string});
}
function UpdateTextNode_1(n:{Text:Text,Dirty:boolean,Value:string}, t:string):void {
  n.Value=t;
  n.Dirty=true;
}
function InsertDoc_1(parent:Element, doc:DocNode, pos:Node):Node {
  while(true)
    {
      if(doc!=null&&doc.$==1){
        const e=((doc as any)).$0;
        return InsertNode_1(parent, ((((e as DocElemNode)).El)as Node), pos);
      }
      else if(doc!=null&&doc.$==2){
        const d=((doc as any)).$0;
        ((d as {Current:DocNode,Dirty:boolean})).Dirty=false;
        doc=((d as {Current:DocNode,Dirty:boolean})).Current;
      }
      else if(doc==null)return pos;
      else if(doc!=null&&doc.$==4){
        const t=((doc as any)).$0;
        return InsertNode_1(parent, ((((t as {Text:Text,Dirty:boolean,Value:string})).Text)as Node), pos);
      }
      else if(doc!=null&&doc.$==5){
        const t_1=((doc as any)).$0;
        return InsertNode_1(parent, ((t_1 as Text)as Node), pos);
      }
      else if(doc!=null&&doc.$==6)return foldBack_1<(Node | DocNode), Node>((_1, _2) =>((((parent_1) =>(el:(Node | DocNode)) =>(pos_1:Node) => el==null||el.constructor===Object?InsertDoc_1(parent_1, ((el as any)as DocNode), pos_1):InsertNode_1(parent_1, ((el as any)as Node), pos_1))(parent))(_1))(_2), (((((doc as any)).$0)as {Els:((Node | DocNode))[],Dirty:boolean,Holes:(DocElemNode)[],Attrs:([Element, Dyn])[],Render?:((a:Element) => void),El?:Element})).Els, pos);
      else {
        const b=((doc as any)).$1;
        const a=((doc as any)).$0;
        doc=(a as DocNode);
        pos=InsertDoc_1(parent, (b as DocNode), pos);
      }
    }
}
function CreateRunState_1(parent:Element, doc:DocNode):RunState {
  return New_18(get_Empty_3(), CreateElemNode_1(parent, (((EmptyAttr_1())as any)as Attr_T), doc));
}
function PerformAnimatedUpdate_1(childrenOnly:boolean, st:RunState, doc:DocNode){
  if(get_UseAnimations_1()){
    const f=() => {
      const cur:NodeSet_1=FindAll_1(doc);
      const change:Anim_1=ComputeChangeAnim_1(st, cur);
      const enter:Anim_1=ComputeEnterAnim_1(st, cur);
      const x=Play_1(Append_2(change, ComputeExitAnim_1(st, cur)));
      const f_1=() => {
        const x_1=SyncElemNodesNextFrame_1(childrenOnly, st);
        const f_2=() => {
          const x_2=Play_1(enter);
          const f_3=() => {
            st.PreviousNodes=cur;
            return(((Return_1<void>(void 0))as any)as ((a:AsyncBody<void>) => void));
          };
          return(((Bind_2<any, any>(((x_2 as any)as ((a:AsyncBody<any>) => void)), (_1, _2) =>((((f_3 as any)as ((a:any) => ((a:AsyncBody<any>) => void))))(_1))(_2)))as any)as ((a:AsyncBody<void>) => void));
        };
        return(((Bind_2<any, any>(((x_1 as any)as ((a:AsyncBody<any>) => void)), (_1, _2) =>((((f_2 as any)as ((a:any) => ((a:AsyncBody<any>) => void))))(_1))(_2)))as any)as ((a:AsyncBody<void>) => void));
      };
      return(((Bind_2<any, any>(((x as any)as ((a:AsyncBody<any>) => void)), (_1, _2) =>((((f_1 as any)as ((a:any) => ((a:AsyncBody<any>) => void))))(_1))(_2)))as any)as ((a:AsyncBody<void>) => void));
    };
    return(((Delay_1<any>((_1, _2) =>((((f as any)as ((a?:void) => ((a:AsyncBody<any>) => void))))(_1))(_2)))as any)as ((a:AsyncBody<void>) => void));
  }
  else return SyncElemNodesNextFrame_1(childrenOnly, st);
}
function PerformSyncUpdate_1(childrenOnly:boolean, st:RunState, doc:DocNode):void {
  const cur:NodeSet_1=FindAll_1(doc);
  SyncElemNode_1(childrenOnly, st.Top);
  st.PreviousNodes=cur;
}
function CreateEmbedNode_1():{Current:DocNode,Dirty:boolean} {
  return({Current:(null as any), Dirty:false}as {Current:DocNode,Dirty:boolean});
}
function UpdateEmbedNode_1(node:{Current:DocNode,Dirty:boolean}, upd:DocNode):void {
  node.Current=upd;
  node.Dirty=true;
}
function InsertNode_1(parent:Element, node:Node, pos:Node):Node {
  InsertAt_1(parent, pos, node);
  return node;
}
function CreateElemNode_1(el:Element, attr_1:Attr_T, children:DocNode):DocElemNode {
  LinkElement_1(el, children);
  const attr_2:Dyn=Insert_1(el, attr_1);
  return DocElemNode.New(attr_2, children, null, el, Int_1(), GetOptional(attr_2.OnAfterRender));
}
function SyncElemNodesNextFrame_1(childrenOnly:boolean, st:RunState){
  if(BatchUpdatesEnabled_1()){
    const c=(ok:((a?:void) => void)) => {
      requestAnimationFrame((a?) => {
        SyncElemNode_1(childrenOnly, st.Top);
        ok();
      });
    };
    return(((FromContinuations_1<void>((_1, _2, _3) => c.apply(null, [_1, _2, _3])))as any)as ((a:AsyncBody<void>) => void));
  }
  else {
    SyncElemNode_1(childrenOnly, st.Top);
    return(((Return_1<void>(void 0))as any)as ((a:AsyncBody<void>) => void));
  }
}
function ComputeExitAnim_1(st:RunState, cur:NodeSet_1):Anim_1 {
  return Concat_2(((map_5<DocElemNode, Anim_1>((n:DocElemNode) => GetExitAnim_1(n.Attr), ToArray_3(Except_3(cur, Filter_2((n:DocElemNode) => HasExitAnim_1(n.Attr), st.PreviousNodes)))))as IEnumerable<Anim_1>));
}
function ComputeEnterAnim_1(st:RunState, cur:NodeSet_1):Anim_1 {
  const x=Filter_2((n:DocElemNode) => HasEnterAnim_1(n.Attr), cur);
  return Concat_2(((map_5<DocElemNode, Anim_1>((n:DocElemNode) => GetEnterAnim_1(n.Attr), ToArray_3(Except_3(st.PreviousNodes, x))))as IEnumerable<Anim_1>));
}
function ComputeChangeAnim_1(st:RunState, cur:NodeSet_1):Anim_1 {
  const f=(n:DocElemNode) => HasChangeAnim_1(n.Attr);
  const relevant:((a:NodeSet_1) => NodeSet_1)=(a:NodeSet_1) => Filter_2(f, a);
  return Concat_2(((map_5<DocElemNode, Anim_1>((n:DocElemNode) => GetChangeAnim_1(n.Attr), ToArray_3(Intersect_2(relevant(st.PreviousNodes), relevant(cur)))))as IEnumerable<Anim_1>));
}
function SyncElemNode_1(childrenOnly:boolean, el:DocElemNode):void {
  !childrenOnly?SyncElement_1(el):void 0;
  Sync_3(el.Children);
  AfterRender_2(el);
}
function InsertBeforeDelim_1(afterDelim:Node, doc:DocNode):Node {
  const p:Node=afterDelim.parentNode;
  const before=globalThis.document.createTextNode("");
  p.insertBefore((before as Node), afterDelim);
  LinkPrevElement_1(afterDelim, doc);
  return(before as Node);
}
function LinkPrevElement_1(el:Node, children:DocNode):void {
  InsertDoc_1((((el.parentNode)as any)as Element), children, el);
}
function CreateDelimitedRunState_1(ldelim:Node, rdelim:Node, doc:DocNode):RunState {
  return New_18(get_Empty_3(), CreateDelimitedElemNode_1(ldelim, rdelim, (((EmptyAttr_1())as any)as Attr_T), doc));
}
function SyncElement_1(el:DocElemNode):void {
  function hasDirtyChildren(el_1:DocElemNode):boolean {
    function dirty(doc:DocNode):boolean {
      while(true)
        {
          if(doc!=null&&doc.$==0){
            const b=((doc as any)).$1;
            const a=((doc as any)).$0;
            if(dirty((a as DocNode)))return true;
            else doc=(b as DocNode);
          }
          else if(doc!=null&&doc.$==2){
            const d=((doc as any)).$0;
            if(((d as {Current:DocNode,Dirty:boolean})).Dirty)return true;
            else doc=((d as {Current:DocNode,Dirty:boolean})).Current;
          }
          else if(doc!=null&&doc.$==6){
            const t=((doc as any)).$0;
            return((t as {Els:((Node | DocNode))[],Dirty:boolean,Holes:(DocElemNode)[],Attrs:([Element, Dyn])[],Render?:((a:Element) => void),El?:Element})).Dirty||exists_4<DocElemNode>(hasDirtyChildren, ((t as {Els:((Node | DocNode))[],Dirty:boolean,Holes:(DocElemNode)[],Attrs:([Element, Dyn])[],Render?:((a:Element) => void),El?:Element})).Holes);
          }
          else return false;
        }
    }
    return dirty(el_1.Children);
  }
  Sync_2(el.El, el.Attr);
  if(hasDirtyChildren(el))DoSyncElement_1(el);
}
function Sync_3(doc:DocNode):void {
  while(true)
    {
      if(doc!=null&&doc.$==1){
        SyncElemNode_1(false, ((((doc as any)).$0)as DocElemNode));
        return;
      }
      else if(doc!=null&&doc.$==2){
        const n=((doc as any)).$0;
        doc=((n as {Current:DocNode,Dirty:boolean})).Current;
      }
      else if(doc==null)return;
      else if(doc!=null&&doc.$==5)return;
      else if(doc!=null&&doc.$==4){
        const d=((doc as any)).$0;
        ((d as {Text:Text,Dirty:boolean,Value:string})).Dirty?(((d as {Text:Text,Dirty:boolean,Value:string})).Text.nodeValue=((d as {Text:Text,Dirty:boolean,Value:string})).Value,((d as {Text:Text,Dirty:boolean,Value:string})).Dirty=false):void 0;
        return;
      }
      else if(doc!=null&&doc.$==6){
        const t=((doc as any)).$0;
        iter_3<DocElemNode>((h:DocElemNode) => {
          SyncElemNode_1(false, h);
        }, ((t as {Els:((Node | DocNode))[],Dirty:boolean,Holes:(DocElemNode)[],Attrs:([Element, Dyn])[],Render?:((a:Element) => void),El?:Element})).Holes);
        iter_3<[Element, Dyn]>((t_1:[Element, Dyn]) => {
          Sync_2(t_1[0], t_1[1]);
        }, ((t as {Els:((Node | DocNode))[],Dirty:boolean,Holes:(DocElemNode)[],Attrs:([Element, Dyn])[],Render?:((a:Element) => void),El?:Element})).Attrs);
        AfterRender_2((((t as {Els:((Node | DocNode))[],Dirty:boolean,Holes:(DocElemNode)[],Attrs:([Element, Dyn])[],Render?:((a:Element) => void),El?:Element})as any)as DocElemNode));
        return;
      }
      else {
        const b=((doc as any)).$1;
        const a=((doc as any)).$0;
        Sync_3((a as DocNode));
        doc=(b as DocNode);
      }
    }
}
function AfterRender_2(el:DocElemNode):void {
  const m:FSharpOption<((a:Element) => void)>=GetOptional(el.Render);
  if(m!=null&&m.$==1){
    (((((m as any)).$0)as ((a:Element) => void)))(el.El);
    SetOptional(el, "Render", null);
  }
}
function CreateDelimitedElemNode_1(ldelim:Node, rdelim:Node, attr_1:Attr_T, children:DocNode):DocElemNode {
  const el=ldelim.parentNode;
  LinkPrevElement_1(rdelim, children);
  const attr_2:Dyn=Insert_1(((el as any)as Element), attr_1);
  return DocElemNode.New(attr_2, children, ((Some_1<[Node, Node]>(([ldelim, rdelim]as [Node, Node])))as FSharpOption<[Node, Node]>), ((el as any)as Element), Int_1(), GetOptional(attr_2.OnAfterRender));
}
function DoSyncElement_1(el:DocElemNode):void {
  const m:FSharpOption<[Node, Node]>=GetOptional(el.Delimiters);
  const parent:Element=m==null?el.El:((((((((m as any)).$0)as [Node, Node]))[1].parentNode)as any)as Element);
  function ins(doc:DocNode, pos:Node):Node {
    while(true)
      {
        if(doc!=null&&doc.$==1)return(((((((doc as any)).$0)as DocElemNode)).El)as Node);
        else if(doc!=null&&doc.$==2){
          const d=((doc as any)).$0;
          if(((d as {Current:DocNode,Dirty:boolean})).Dirty){
            ((d as {Current:DocNode,Dirty:boolean})).Dirty=false;
            return InsertDoc_1(parent, ((d as {Current:DocNode,Dirty:boolean})).Current, pos);
          }
          else doc=((d as {Current:DocNode,Dirty:boolean})).Current;
        }
        else if(doc==null)return pos;
        else if(doc!=null&&doc.$==4)return(((((((doc as any)).$0)as {Text:Text,Dirty:boolean,Value:string})).Text)as Node);
        else if(doc!=null&&doc.$==5)return(((((doc as any)).$0)as Text)as Node);
        else if(doc!=null&&doc.$==6){
          const t=((doc as any)).$0;
          if(((t as {Els:((Node | DocNode))[],Dirty:boolean,Holes:(DocElemNode)[],Attrs:([Element, Dyn])[],Render?:((a:Element) => void),El?:Element})).Dirty)((t as {Els:((Node | DocNode))[],Dirty:boolean,Holes:(DocElemNode)[],Attrs:([Element, Dyn])[],Render?:((a:Element) => void),El?:Element})).Dirty=false;
          return foldBack_1<(Node | DocNode), Node>((_2, _3) => _2==null||_2.constructor===Object?ins(((_2 as any)as DocNode), _3):((_2 as any)as Node), ((t as {Els:((Node | DocNode))[],Dirty:boolean,Holes:(DocElemNode)[],Attrs:([Element, Dyn])[],Render?:((a:Element) => void),El?:Element})).Els, pos);
        }
        else {
          const b=((doc as any)).$1;
          const a=((doc as any)).$0;
          doc=(a as DocNode);
          pos=ins((b as DocNode), pos);
        }
      }
  }
  Iter_1((e:Node) => {
    RemoveNode_1(parent, e);
  }, Except_4(DocChildren_1(el), Children_1(parent, GetOptional(el.Delimiters))));
  const _1=el.Children;
  const m_1:FSharpOption<[Node, Node]>=GetOptional(el.Delimiters);
  ins(_1, m_1!=null&&m_1.$==1?(((((m_1 as any)).$0)as [Node, Node]))[1]:null);
}
interface Runner_Runner<T0>{
  $:0;
  $0:((a:any) => FSharpChoice<T0, any>);
}
type Runner<T0> = (Runner_1<T0> & (Runner_Runner<T0>))
class Runner_1<T0>{
  Invoke(a):FSharpChoice<T0, any> {
    return(((this.$0)as ((a:any) => FSharpChoice<T0, ((a:AsyncBody<T0>) => void)>)))(a);
  }
  Expect(assertionCount:((a:T0) => number)):Runner<T0> {
    return this.AddTest((_1, _2) => _1.expect(assertionCount(_2)));
  }
  static Yield<T0>(x:T0):Runner<T0> {
    return((Runner_1.Runner<T0>((asserter?) =>((Choice1Of2_1<T0, ((a:AsyncBody<T0>) => void)>(x))as FSharpChoice<T0, ((a:AsyncBody<T0>) => void)>)))as Runner<T0>);
  }
  EqualMsg<T1>(actual:((a:T0) => T1), expected:((a:T0) => T1), message:string):Runner<T0> {
    return this.AddTest((_1, _2) => {
      const actual_1:T1=actual(_2);
      const expected_1:T1=expected(_2);
      return _1.pushResult({
        result:Equals_1<T1>(actual_1, expected_1), 
        actual:actual_1, 
        expected:expected_1, 
        message:message
      });
    });
  }
  EqualMsgAsync<T1>(actual:((a:T0) => any), expected:((a:T0) => T1), message:string):Runner<T0> {
    return this.AddTestAsync((_1, _2) => {
      const f=() => {
        const expected_1:T1=expected(_2);
        const x=actual(_2);
        const f_1=(a:T1) => {
          _1.pushResult({
            result:Equals_1<T1>(a, expected_1), 
            actual:a, 
            expected:expected_1, 
            message:message
          });
          return(((Return_1<void>(void 0))as any)as ((a:AsyncBody<void>) => void));
        };
        return(((Bind_2<any, any>(((x as any)as ((a:AsyncBody<any>) => void)), (_3, _4) =>((((f_1 as any)as ((a:any) => ((a:AsyncBody<any>) => void))))(_3))(_4)))as any)as ((a:AsyncBody<void>) => void));
      };
      return(((Delay_1<any>((_3, _4) =>((((f as any)as ((a?:void) => ((a:AsyncBody<any>) => void))))(_3))(_4)))as any)as ((a:AsyncBody<void>) => void));
    });
  }
  For<T1>(y:((a:T0) => Runner<T1>)):Runner<T1> {
    return((Runner_1.Runner<T1>((asserter) => {
      const m:FSharpChoice<T0, any>=this.Invoke(asserter);
      if(m.$==1){
        const a=((m as any)).$0;
        const f=() => {
          const f_1=(a_1:T0) => {
            const m_1:FSharpChoice<T1, any>=y(a_1).Invoke(asserter);
            return m_1.$==1?((((m_1 as any)).$0)as ((a:AsyncBody<T1>) => void)):(((Return_1<T1>(((((m_1 as any)).$0)as T1)))as any)as ((a:AsyncBody<T1>) => void));
          };
          return(((Bind_2<any, any>((((a as ((a:AsyncBody<T0>) => void))as any)as ((a:AsyncBody<any>) => void)), (_1, _2) =>((((f_1 as any)as ((a:any) => ((a:AsyncBody<any>) => void))))(_1))(_2)))as any)as ((a:AsyncBody<T1>) => void));
        };
        return((Choice2Of2_1<T1, ((a:AsyncBody<T1>) => void)>((((Delay_1<any>((_1, _2) =>((((f as any)as ((a?:void) => ((a:AsyncBody<any>) => void))))(_1))(_2)))as any)as ((a:AsyncBody<T1>) => void))))as FSharpChoice<T1, ((a:AsyncBody<T1>) => void)>);
      }
      else return y(((((m as any)).$0)as T0)).Invoke(asserter);
    }))as Runner<T1>);
  }
  Equal<T1>(actual:((a:T0) => T1), expected:((a:T0) => T1)):Runner<T0> {
    return this.AddTest((_1, _2) => {
      const actual_1:T1=actual(_2);
      const expected_1:T1=expected(_2);
      return _1.pushResult({
        result:Equals_1<T1>(actual_1, expected_1), 
        actual:actual_1, 
        expected:expected_1
      });
    });
  }
  EqualAsync<T1>(actual:((a:T0) => any), expected:((a:T0) => T1)):Runner<T0> {
    return this.AddTestAsync((_1, _2) => {
      const f=() => {
        const expected_1:T1=expected(_2);
        const x=actual(_2);
        const f_1=(a:T1) => {
          _1.pushResult({
            result:Equals_1<T1>(a, expected_1), 
            actual:a, 
            expected:expected_1
          });
          return(((Return_1<void>(void 0))as any)as ((a:AsyncBody<void>) => void));
        };
        return(((Bind_2<any, any>(((x as any)as ((a:AsyncBody<any>) => void)), (_3, _4) =>((((f_1 as any)as ((a:any) => ((a:AsyncBody<any>) => void))))(_3))(_4)))as any)as ((a:AsyncBody<void>) => void));
      };
      return(((Delay_1<any>((_3, _4) =>((((f as any)as ((a?:void) => ((a:AsyncBody<any>) => void))))(_3))(_4)))as any)as ((a:AsyncBody<void>) => void));
    });
  }
  static Zero<T0>():Runner<T0> {
    return((Runner_1.Runner<T0>((asserter?) =>((Choice1Of2_1<T0, ((a:AsyncBody<T0>) => void)>(void 0))as FSharpChoice<T0, ((a:AsyncBody<T0>) => void)>)))as Runner<T0>);
  }
  IsFalseMsg(value:((a:T0) => boolean), message:string):Runner<T0> {
    return this.AddTest((_1, _2) => _1.strictEqual(value(_2), false, message));
  }
  IsTrueMsg(value:((a:T0) => boolean), message:string):Runner<T0> {
    return this.AddTest((_1, _2) => _1.strictEqual(value(_2), true, message));
  }
  AddTest(t:((a:any, b:T0) => void)):Runner<T0> {
    return((Runner_1.Runner<T0>((asserter) => Map_8<T0, T0>((args:T0) => {
      t(asserter, args);
      return args;
    }, this.Invoke(asserter))))as Runner<T0>);
  }
  static Runner<T0>(Item:((a:any) => FSharpChoice<T0, any>)):Runner<T0> {
    return Create_6(Runner_1, {$:0, $0:Item});
  }
  AddTestAsync(t:((a:any, b:T0) => any)):Runner<T0> {
    return((Runner_1.Runner<T0>((asserter) => MapAsync_5<T0, T0, T0>((args:T0) => {
      const f=() => {
        const x=t(asserter, args);
        const f_1=() =>(((Return_1<T0>(args))as any)as ((a:AsyncBody<T0>) => void));
        return(((Bind_2<any, any>(((x as any)as ((a:AsyncBody<any>) => void)), (_1, _2) =>((((f_1 as any)as ((a:any) => ((a:AsyncBody<any>) => void))))(_1))(_2)))as any)as ((a:AsyncBody<T0>) => void));
      };
      return(((Delay_1<any>((_1, _2) =>((((f as any)as ((a?:void) => ((a:AsyncBody<any>) => void))))(_1))(_2)))as any)as ((a:AsyncBody<T0>) => void));
    }, this.Invoke(asserter))))as Runner<T0>);
  }
  $:number;
  $0;
}
function WithTimeout_1<T0, T1>(timeOut:T0, a:T1):T1 {
  return a;
}
function Map_8<T0, T1>(f:((a:T0) => T1), x:FSharpChoice<T0, any>):FSharpChoice<T1, any> {
  if(x.$==1){
    const args=((x as any)).$0;
    const f_1=() => {
      const f_2=(a:T0) =>(((Return_1<T1>(f(a)))as any)as ((a:AsyncBody<T1>) => void));
      return(((Bind_2<any, any>((((args as ((a:AsyncBody<T0>) => void))as any)as ((a:AsyncBody<any>) => void)), (_1, _2) =>((((f_2 as any)as ((a:any) => ((a:AsyncBody<any>) => void))))(_1))(_2)))as any)as ((a:AsyncBody<T1>) => void));
    };
    return((Choice2Of2_1<T1, ((a:AsyncBody<T1>) => void)>((((Delay_1<any>((_1, _2) =>((((f_1 as any)as ((a?:void) => ((a:AsyncBody<any>) => void))))(_1))(_2)))as any)as ((a:AsyncBody<T1>) => void))))as FSharpChoice<T1, ((a:AsyncBody<T1>) => void)>);
  }
  else return((Choice1Of2_1<T1, ((a:AsyncBody<T1>) => void)>(f(((((x as any)).$0)as T0))))as FSharpChoice<T1, ((a:AsyncBody<T1>) => void)>);
}
function MapAsync_5<T0, T1, T2>(f:((a:T0) => any), x:FSharpChoice<T0, any>):FSharpChoice<T2, any> {
  if(x.$==1){
    const args=((x as any)).$0;
    const f_1=() => {
      const f_2=(a:T0) => f(a);
      return(((Bind_2<any, any>((((args as ((a:AsyncBody<T0>) => void))as any)as ((a:AsyncBody<any>) => void)), (_1, _2) =>((((f_2 as any)as ((a:any) => ((a:AsyncBody<any>) => void))))(_1))(_2)))as any)as ((a:AsyncBody<T1>) => void));
    };
    return((Choice2Of2_1<T2, ((a:AsyncBody<T1>) => void)>((((Delay_1<any>((_1, _2) =>((((f_1 as any)as ((a?:void) => ((a:AsyncBody<any>) => void))))(_1))(_2)))as any)as ((a:AsyncBody<T1>) => void))))as FSharpChoice<T2, ((a:AsyncBody<T1>) => void)>);
  }
  else return((Choice2Of2_1<T2, ((a:AsyncBody<T1>) => void)>(f(((((x as any)).$0)as T0))))as FSharpChoice<T2, ((a:AsyncBody<T1>) => void)>);
}
function Delay_1<T0>(mk:((a:void, b:AsyncBody<T0>) => void)):((a:AsyncBody<T0>) => void) {
  return(c:AsyncBody<T0>) => {
    try {
      mk(void 0, c);
    }
    catch(e){
      c.k(((No_1<T0>(e))as Result<T0>));
    }
  };
}
function Return_1<T0>(x:T0):((a:AsyncBody<T0>) => void) {
  return(c:AsyncBody<T0>) => {
    c.k(((Ok_1<T0>(x))as Result<T0>));
  };
}
function FromContinuations_1<T0>(subscribe:((a:((a:T0) => void), b:((a:Error) => void), c:((a:OperationCanceledException) => void)) => void)):((a:AsyncBody<T0>) => void) {
  return(c:AsyncBody<T0>) => {
    let continued:boolean=false;
    const once=(cont:((a?:void) => void)) => {
      if(continued)FailWith_1<void>("A continuation provided by Async.FromContinuations was invoked multiple times");
      else {
        continued=true;
        scheduler_1().Fork(cont);
      }
    };
    subscribe((a:T0) => {
      once(() => {
        c.k(((Ok_1<T0>(a))as Result<T0>));
      });
    }, (e:Error) => {
      once(() => {
        c.k(((No_1<T0>(e))as Result<T0>));
      });
    }, (e:OperationCanceledException) => {
      once(() => {
        c.k(((Cc_1<T0>(e))as Result<T0>));
      });
    });
  };
}
function Bind_2<T0, T1>(r:((a:AsyncBody<T0>) => void), f:((a:T0, b:AsyncBody<T1>) => void)):((a:AsyncBody<T1>) => void) {
  return checkCancel_1<T1>((c:AsyncBody<T1>) => {
    r(New_19((a:Result<T0>) => {
      if(a.$==0){
        const x=((a as any)).$0;
        scheduler_1().Fork(() => {
          try {
            f((x as T0), c);
          }
          catch(e){
            c.k(((No_1<T1>(e))as Result<T1>));
          }
        });
      }
      else scheduler_1().Fork(() => {
        c.k(((a as any)as Result<T1>));
      });
    }, c.ct));
  });
}
function Sleep_1(ms:number):((a:AsyncBody<void>) => void) {
  return(c:AsyncBody<void>) => {
    let creg:IDisposable;
    const pending:any=setTimeout(() => {
      creg.Dispose();
      scheduler_1().Fork(() => {
        c.k(((Ok_1<void>(void 0))as Result<void>));
      });
    }, ms);
    creg=Register_1(c.ct, () => {
      clearTimeout(pending);
      scheduler_1().Fork(() => {
        cancel_1<void>(c);
      });
    });
  };
}
function AwaitEvent_1<T0>(e, ca:FSharpOption<((a?:void) => void)>):((a:AsyncBody<T0>) => void) {
  return(c:AsyncBody<T0>) => {
    let sub:IDisposable, creg:IDisposable;
    sub=e.Subscribe(observer_1<T0>((x:T0) => {
      sub.Dispose();
      creg.Dispose();
      scheduler_1().Fork(() => {
        c.k(((Ok_1<T0>(x))as Result<T0>));
      });
    }));
    creg=Register_1(c.ct, () => {
      if(ca!=null&&ca.$==1)(((((ca as any)).$0)as ((a?:void) => void)))();
      else {
        sub.Dispose();
        scheduler_1().Fork(() => {
          cancel_1<T0>(c);
        });
      }
    });
  };
}
function TryFinally_1<T0>(run:((a:AsyncBody<T0>) => void), f:((a?:void) => void)):((a:AsyncBody<T0>) => void) {
  return(c:AsyncBody<T0>) => {
    run(New_19((r:Result<T0>) => {
      try {
        f();
        c.k(r);
      }
      catch(e){
        c.k(((No_1<T0>(e))as Result<T0>));
      }
    }, c.ct));
  };
}
function TryWith_1<T0>(r:((a:AsyncBody<T0>) => void), f:((a:Error, b:AsyncBody<T0>) => void)):((a:AsyncBody<T0>) => void) {
  return(c:AsyncBody<T0>) => {
    r(New_19((a:Result<T0>) => {
      if(a.$==0)c.k(((Ok_1<T0>(((((a as any)).$0)as T0)))as Result<T0>));
      else if(a.$==1){
        try {
          f(((((a as any)).$0)as Error), c);
        }
        catch(e){
          c.k(((a as any)as Result<T0>));
        }
      }
      else c.k(((a as any)as Result<T0>));
    }, c.ct));
  };
}
function Start_1(c:((a:AsyncBody<void>) => void), ctOpt:FSharpOption<CT>):void {
  const d=(defCTS_1())[0];
  const ct:CT=ctOpt==null?((d as any)as CT):((((ctOpt as any)).$0)as CT);
  scheduler_1().Fork(() => {
    if(!ct.c)c(New_19((a:Result<void>) => {
      if(a.$==1)UncaughtAsyncError_1(((((a as any)).$0)as Error));
    }, ct));
  });
}
function checkCancel_1<T0>(r:((a:AsyncBody<T0>) => void)):((a:AsyncBody<T0>) => void) {
  return(c:AsyncBody<T0>) => {
    if(c.ct.c)cancel_1<T0>(c);
    else r(c);
  };
}
function Register_1(ct:CT, callback:((a?:void) => void)):IDisposable {
  if(ct===noneCT_1())return{Dispose(){
    return void 0;
  }};
  else {
    const i:number=ct.r.push(callback)-1|0;
    return{Dispose(){
      return set_1<((a?:void) => void)>(ct.r, i, () => { });
    }};
  }
}
function cancel_1<T0>(c:AsyncBody<T0>):void {
  c.k(((Cc_1<T0>(new OperationCanceledException("New_1", (((c.ct)as any)as {c:boolean,r:((() => void))[]}))))as Result<T0>));
}
function defCTS_1():[CancellationTokenSource] {
  return _c_17.defCTS;
}
function UncaughtAsyncError_1(e:Error):void {
  console.log("WebSharper: Uncaught asynchronous exception", (e as any));
}
function scheduler_1():Scheduler {
  return _c_17.scheduler;
}
function noneCT_1():CT {
  return _c_17.noneCT;
}
function Zero_1():((a:AsyncBody<void>) => void) {
  return _c_17.Zero;
}
function StartWithContinuations_1<T0>(c:((a:AsyncBody<T0>) => void), s:((a:T0) => void), f:((a:Error) => void), cc:((a:OperationCanceledException) => void), ctOpt:FSharpOption<CT>):void {
  const d=(defCTS_1())[0];
  const ct:CT=ctOpt==null?((d as any)as CT):((((ctOpt as any)).$0)as CT);
  if(!ct.c)c(New_19((a:Result<T0>) => {
    if(a.$==1)f(((((a as any)).$0)as Error));
    else if(a.$==2)cc(((((a as any)).$0)as OperationCanceledException));
    else s(((((a as any)).$0)as T0));
  }, ct));
}
class Event_2<T0>{
  Handlers:(((a:any, b:T0) => void))[];
  Trigger(x:T0):void {
    const a:(((a:any, b:T0) => void))[]=((((this.Handlers)as any)as (((a:any, b:T0) => void))[])).slice();
    for(let i=0, _1=a.length-1|0;i<=_1;i++)(get_1<((a:any, b:T0) => void)>(a, i))(null, x);
  }
  Subscribe_1(observer_2:IObserver<T0>):IDisposable {
    const this_1=this;
    const h=(a, x:T0) => observer_2.OnNext(x);
    this.AddHandler_1(h);
    return{Dispose(){
      return this_1.RemoveHandler_1(h);
    }};
  }
  AddHandler_1(h:((a:any, b:T0) => void)):void {
    ((((this.Handlers)as any)as (((a:any, b:T0) => void))[])).push(h);
  }
  RemoveHandler_1(h:((a:any, b:T0) => void)):void {
    const o:FSharpOption<number>=tryFindIndex_3<((a:any, b:T0) => void)>((y:((a:any, b:T0) => void)) => Equals_1<((a:any, b:T0) => void)>(h, y), ((this.Handlers)as IEnumerable<((a:any, b:T0) => void)>));
    if(o==null){ }
    else((((this.Handlers)as any)as (((a:any, b:T0) => void))[])).splice(((((o as any)).$0)as number), 1);
  }
  Dispose():void { }
  Subscribe(observer_2:IObserver<T0>):IDisposable {
    return this.Subscribe_1(observer_2);
  }
  static New<T0>(Handlers:(((a:any, b:T0) => void))[]):Event_2<T0> {
    return Create_6(Event_2, {Handlers:Handlers});
  }
}
function ofSeqNonCopying_1<T0>(xs:IEnumerable<T0>):(T0)[] {
  if(xs instanceof Array)return((xs as any)as (T0)[]);
  else if(xs instanceof FSharpList_1)return ofList_1<T0>(((xs as any)as FSharpList<T0>));
  else if((xs as any)===null)return[];
  else {
    const q:(T0)[]=[];
    const o:IEnumerator_1<T0>=Get_2<T0>(((xs as any)as IEnumerable<T0>));
    try {
      while(o.MoveNext())
        q.push(o.Current);
      return q;
    }
    finally {
      if(typeof(o as any)=="object"&&isIDisposable_1((o as any)))(((o as any)as IDisposable)).Dispose();
    }
  }
}
function TreeReduce_1<T0>(defaultValue:T0, reduction:((a:T0, b:T0) => T0), array:(T0)[]):T0 {
  const l:number=length_3<any>(((array as any)as any[]));
  function loop(off:number){
    return(len:number) => {
      switch(len<=0?0:len===1?off>=0&&off<l?1:2:2){
        case 0:
          return defaultValue;
        case 1:
          return get_1<T0>(array, off);
        case 2:
          const l2:number=len/2>>0;
          return reduction((loop(off))(l2), (loop(off+l2|0))(len-l2|0));
      }
    };
  }
  return(loop(0))(l);
}
function mapInPlace_2<T0, T1>(f:((a:T0) => T1), arr:(T0)[]):(T1)[] {
  for(let i=0, _1=arr.length-1|0;i<=_1;i++)arr[i]=(((f(arr[i]))as any)as T0);
  return((arr as any)as (T1)[]);
}
function MapTreeReduce_1<T0, T1>(mapping:((a:T0) => T1), defaultValue:T1, reduction:((a:T1, b:T1) => T1), array:(T0)[]):T1 {
  const l:number=length_3<any>(((array as any)as any[]));
  function loop(off:number){
    return(len:number) => {
      switch(len<=0?0:len===1?off>=0&&off<l?1:2:2){
        case 0:
          return defaultValue;
        case 1:
          return mapping(get_1<T0>(array, off));
        case 2:
          const l2:number=len/2>>0;
          return reduction((loop(off))(l2), (loop(off+l2|0))(len-l2|0));
      }
    };
  }
  return(loop(0))(l);
}
interface DocTreeNode {
  Els:((Node | DocNode))[];
  Dirty:boolean;
  Holes:(DocElemNode)[];
  Attrs:([Element, Dyn])[];
  Render?:((a:Element) => void);
  El?:Element;
}
class DocElemNode {
  Attr:Dyn;
  Children:DocNode;
  Delimiters?:[Node, Node];
  El:Element;
  ElKey:number;
  Render?:((a:Element) => void);
  Equals(o):boolean {
    return this.ElKey===(((o as any)as DocElemNode)).ElKey;
  }
  GetHashCode():number {
    return this.ElKey;
  }
  static New(Attr_2:Dyn, Children_2:DocNode, Delimiters:FSharpOption<[Node, Node]>, El:Element, ElKey:number, Render:FSharpOption<((a:Element) => void)>):DocElemNode {
    const _1={
      Attr:Attr_2, 
      Children:Children_2, 
      El:El, 
      ElKey:ElKey
    };
    SetOptional(_1, "Delimiters", Delimiters);
    SetOptional(_1, "Render", Render);
    return Create_6(DocElemNode, _1);
  }
}
function Ready_1<T0>(Item1:T0, Item2:((ISnap | ((a?:void) => void)))[]):SnapState<T0> {
  return{
    $:2, 
    $0:Item1, 
    $1:Item2
  };
}
function Waiting_1<T0>(Item1:(((a:T0) => void))[], Item2:((ISnap | ((a?:void) => void)))[]):SnapState<T0> {
  return{
    $:3, 
    $0:Item1, 
    $1:Item2
  };
}
function Forever_1<T0>(Item:T0):SnapState<T0> {
  return{$:0, $0:Item};
}
interface Forever_1<T0>{
  $:0;
  $0:T0;
}
interface Ready_1<T0>{
  $:2;
  $0:T0;
  $1:((ISnap | ((a?:void) => void)))[];
}
interface Waiting_1<T0>{
  $:3;
  $0:(((a:T0) => void))[];
  $1:((ISnap | ((a?:void) => void)))[];
}
type SnapState<T0> = (Forever_1<T0> | null | Ready_1<T0> | Waiting_1<T0>)
interface LazyView<T0>{
  c:Snap<T0>;
  o:((a?:void) => Snap<T0>);
}
function Obsolete_1<T0>(sn:Snap<T0>):void {
  let _1;
  const m:SnapState<T0>=sn.s;
  if(!(m==null||(m!=null&&m.$==2?(_1=((((m as any)).$1)as ((ISnap | ((a?:void) => void)))[]),false):m!=null&&m.$==3?(_1=((((m as any)).$1)as ((ISnap | ((a?:void) => void)))[]),false):true))){
    sn.s=null;
    for(let i=0, _2=length_3<any>(((_1 as any)as any[]))-1|0;i<=_2;i++){
      const o=get_1<(ISnap | ((a?:void) => void))>(_1, i);
      if(typeof o=="object")(((sn_1:ISnap) => {
        Obsolete_1<any>(((sn_1 as any)as Snap<any>));
      })(o));
      else o();
    }
  }
}
interface Snap<T0>{
  s:SnapState<T0>;
}
class DynamicAttrNode<T0>extends Object_1 {
  push:((a:Element) => ((a:T0) => void));
  value:T0;
  dirty:boolean;
  updates:(() => Snap<void>);
  get NChanged():(() => Snap<void>) {
    return this.updates;
  }
  NGetExitAnim(parent:Element):Anim_1 {
    return get_Empty_2();
  }
  NGetEnterAnim(parent:Element):Anim_1 {
    return get_Empty_2();
  }
  NGetChangeAnim(parent:Element):Anim_1 {
    return get_Empty_2();
  }
  NSync(parent:Element):void {
    if(this.dirty){
      (this.push(parent))(this.value);
      this.dirty=false;
    }
  }
  constructor(view:(() => Snap<T0>), push:((a:Element) => ((a:T0) => void))){
    super();
    this.push=push;
    this.value=void 0;
    this.dirty=false;
    this.updates=Map_5<T0, void>((x:T0) => {
      this.value=x;
      this.dirty=true;
    }, view);
  }
}
class ArgumentException extends Error {
  paramName:string;
  static New_2(message:string):ArgumentException {
    return new ArgumentException("New_2", message);
  }
  static New(message:string, paramName:string):ArgumentException {
    return new ArgumentException("New", message, paramName);
  }
  constructor(i:"New_2", message:string)
  constructor(i:"New", message:string, paramName:string)
  constructor(i, _1?, _2?){
    let message;
    if(i=="New_2"){
      message=_1;
      i="New";
      _1=message;
      _2=null;
    }
    const message_1=_1;
    const paramName=_2;
    super(paramName==null?message_1:message_1+" (Parameter '"+paramName+"')");
    this.paramName=paramName;
  }
}
class ArgumentOutOfRangeException extends ArgumentException {
  static New_2(paramName:string):ArgumentOutOfRangeException {
    return new ArgumentOutOfRangeException("New_2", paramName);
  }
  static New(paramName:string, message:string):ArgumentOutOfRangeException {
    return new ArgumentOutOfRangeException("New", paramName, message);
  }
  constructor(i:"New_2", paramName:string)
  constructor(i:"New", paramName:string, message:string)
  constructor(i, _1?, _2?){
    let paramName;
    if(i=="New_2"){
      paramName=_1;
      i="New";
      _1=paramName;
      _2="Specified argument was out of the range of valid values.";
    }
    const paramName_1=_1;
    const message=_2;
    super("New", message, paramName_1);
  }
}
class ArrayStorage<T0>extends Object_1 {
  init:(T0)[];
  SRemoveIf(pred:((a:T0) => boolean), arr:(T0)[]):(T0)[] {
    return filter_5<T0>((i:T0) =>!pred(i), arr);
  }
  SSetAt(idx:number, elem:T0, arr:(T0)[]):(T0)[] {
    set_1<T0>(arr, idx, elem);
    return arr;
  }
  SAppend(i:T0, arr:(T0)[]):(T0)[] {
    arr.push(i);
    return arr;
  }
  SInit():(T0)[] {
    return this.init;
  }
  constructor(init_8:(T0)[]){
    super();
    this.init=init_8;
  }
}
interface AL0<T0>{
  $:0;
}
interface AL1<T0>{
  $:1;
  $0:T0;
}
interface AL2<T0>{
  $:2;
  $0:AppendList<T0>;
  $1:AppendList<T0>;
}
interface AL3<T0>{
  $:3;
  $0:(T0)[];
}
type AppendList<T0> = (AL0<T0> | AL1<T0> | AL2<T0> | AL3<T0>)
interface Finally {
  $:0;
  $0:((a?:void) => void);
}
interface Work {
  $:1;
  $0:{Compute:((a:number) => void),Duration:number};
}
type Animation_T = (Finally | Work)
let _c_7=Lazy((_i) => {
  class $StartupCode_Animation_1 {
    static {
      _c_7=((_i(this))as any);
    }
    static UseAnimations:boolean;
    static CubicInOut:Easing;
    static {
      this.CubicInOut=Easing.Custom((t:number) => {
        const t2:number=t*t;
        return 3*t2-2*(t2*t);
      });
      this.UseAnimations=true;
    }
  }
  return $StartupCode_Animation_1;
});
type _c_7 = InstanceType<typeof _c_7>
type $StartupCode_Animation = InstanceType<typeof _c_7>
class AnimatedAttrNode<T0>extends Object_1 {
  tr:Trans<T0>;
  push:((a:Element) => ((a:T0) => void));
  logical:FSharpOption<T0>;
  visible:FSharpOption<T0>;
  dirty:boolean;
  updates:(() => Snap<void>);
  pushVisible(el:Element, v:T0):void {
    this.visible=((Some_1<T0>(v))as FSharpOption<T0>);
    this.dirty=true;
    (this.push(el))(v);
  }
  sync(p:Element):void {
    if(this.dirty){
      const x=this.logical;
      if(x==null){ }
      else(this.push(p))(((((x as any)).$0)as T0));
      this.visible=this.logical;
      this.dirty=false;
    }
  }
  get NChanged():(() => Snap<void>) {
    return this.updates;
  }
  NGetExitAnim(parent:Element):Anim_1 {
    const m:FSharpOption<T0>=this.visible;
    return WhenDone_1(() => {
      this.dirty=true;
      this.visible=null;
    }, m!=null&&m.$==1?Pack_1(Map_7<T0, void>((v:T0) => {
      this.pushVisible(parent, v);
    }, AnimateExit_1<T0>(this.tr, ((((m as any)).$0)as T0)))):get_Empty_2());
  }
  NGetEnterAnim(parent:Element):Anim_1 {
    let _1, _2;
    const _3=this.visible;
    const _4=this.logical;
    switch(_3==null?_4!=null&&_4.$==1?(_1=((((_4 as any)).$0)as T0),1):2:_4!=null&&_4.$==1?this.dirty?(_1=[((((_4 as any)).$0)as T0), ((((_3 as any)).$0)as T0)],0):2:2){
      case 0:
        _2=Pack_1(Map_7<T0, void>((v:T0) => {
          this.pushVisible(parent, v);
        }, AnimateChange_1<T0>(this.tr, _1[1], _1[0])));
        break;
      case 1:
        _2=Pack_1(Map_7<T0, void>((v:T0) => {
          this.pushVisible(parent, v);
        }, AnimateEnter_1<T0>(this.tr, _1)));
        break;
      case 2:
        _2=get_Empty_2();
        break;
    }
    return WhenDone_1(() => {
      this.sync(parent);
    }, _2);
  }
  NGetChangeAnim(parent:Element):Anim_1 {
    let _1;
    const _2=this.visible;
    const _3=this.logical;
    return WhenDone_1(() => {
      this.sync(parent);
    }, _2!=null&&_2.$==1&&(_3!=null&&_3.$==1&&(this.dirty&&(_1=[((((_3 as any)).$0)as T0), ((((_2 as any)).$0)as T0)],true)))?Pack_1(Map_7<T0, void>((v:T0) => {
      this.pushVisible(parent, v);
    }, AnimateChange_1<T0>(this.tr, _1[1], _1[0]))):get_Empty_2());
  }
  NSync(parent:Element):void { }
  constructor(tr:Trans<T0>, view:(() => Snap<T0>), push:((a:Element) => ((a:T0) => void))){
    super();
    this.tr=tr;
    this.push=push;
    this.logical=null;
    this.visible=null;
    this.dirty=true;
    this.updates=Map_5<T0, void>((x:T0) => {
      this.logical=((Some_1<T0>(x))as FSharpOption<T0>);
      this.dirty=true;
    }, view);
  }
}
function notPresent_1<T0>():T0 {
  throw((new KeyNotFoundException("New_1"))as Error);
}
function convertTextNode_1(n:Node):void {
  let m:string[]=null;
  let li:number=0;
  const s:string=n.textContent;
  const strRE:RegExp=new RegExp(TextHoleRE_1(), "g");
  while(m=strRE.exec(s),m!==null)
    {
      n.parentNode.insertBefore(((globalThis.document.createTextNode(string_1(s, ((Some_1<number>(li))as FSharpOption<number>), ((Some_1<number>((strRE.lastIndex-get_1<string>(m, 0).length|0)-1|0))as FSharpOption<number>))))as Node), n);
      li=strRE.lastIndex;
      const hole:Element=globalThis.document.createElement("span");
      hole.setAttribute("ws-replace", get_1<string>(m, 1).toLowerCase());
      n.parentNode.insertBefore((hole as Node), n);
    }
  strRE.lastIndex=0;
  n.textContent=string_1(s, ((Some_1<number>(li))as FSharpOption<number>), null);
}
function failNotLoaded_1(name:string):void {
  console.warn("Instantiating non-loaded template", (name as any));
}
function fillTextHole_1(instance:Element, fillWith:string, templateName:string):FSharpOption<string> {
  const m:Element=instance.querySelector("[ws-replace]");
  return Equals_1<Element>(m, null)?(console.warn("Filling non-existent text hole", (templateName as any)),null):(m.parentNode.replaceChild(((globalThis.document.createTextNode(fillWith))as Node), (m as Node)),((Some_1<string>(m.getAttribute("ws-replace")))as FSharpOption<string>));
}
function removeHolesExcept_1(instance:Element, dontRemove:HashSet<string>):void {
  const run=(attrName:string) => {
    foreachNotPreserved_1(instance, "["+attrName+"]", (e:Element) => {
      if(!dontRemove.Contains(e.getAttribute(attrName)))e.removeAttribute(attrName);
    });
  };
  run("ws-attr");
  run("ws-onafterrender");
  run("ws-var");
  foreachNotPreserved_1(instance, "[ws-hole]", (e:Element) => {
    if(!dontRemove.Contains(e.getAttribute("ws-hole"))){
      e.removeAttribute("ws-hole");
      while(e.hasChildNodes())
        e.removeChild(e.lastChild);
    }
  });
  foreachNotPreserved_1(instance, "[ws-replace]", (e:Element) => {
    if(!dontRemove.Contains(e.getAttribute("ws-replace")))e.parentNode.removeChild((e as Node));
  });
  foreachNotPreserved_1(instance, "[ws-on]", (e:Element) => {
    e.setAttribute("ws-on", concat_1(" ", ((filter_5<string>((x:string) => dontRemove.Contains(get_1<string>(SplitChars_1(((x as any)as string), [":"], 1), 1)), SplitChars_1((((e.getAttribute("ws-on"))as any)as string), [" "], 1)))as IEnumerable<string>)));
  });
  foreachNotPreserved_1(instance, "[ws-attr-holes]", (e:Element) => {
    const holeAttrs:string[]=SplitChars_1((((e.getAttribute("ws-attr-holes"))as any)as string), [" "], 1);
    for(let i=0, _1=holeAttrs.length-1|0;i<=_1;i++){
      const attrName:string=get_1<string>(holeAttrs, i);
      const this_1=new RegExp(TextHoleRE_1(), "g");
      e.setAttribute(attrName, e.getAttribute(attrName).replace(this_1, ((((_2, _3) => dontRemove.Contains(_3)?_2:"")as Function)as any)));
    }
  });
}
function fillInstanceAttrs_1(instance:Element, fillWith:Element):void {
  convertAttrs_1(fillWith);
  const name:string=fillWith.nodeName.toLowerCase();
  const m:Element=instance.querySelector("[ws-attr="+name+"]");
  if(Equals_1<Element>(m, null))console.warn("Filling non-existent attr hole", (name as any));
  else {
    m.removeAttribute("ws-attr");
    for(let i=0, _1=fillWith.attributes.length-1|0;i<=_1;i++){
      const a:Attr=fillWith.attributes.item(i);
      if(a.name=="class"&&m.hasAttribute("class"))m.setAttribute("class", m.getAttribute("class")+" "+a.nodeValue);
      else m.setAttribute(a.name, a.nodeValue);
    }
  }
}
function mapHoles_1(t:Element, mappings:Dictionary<string, string>):void {
  const run=(attrName:string) => {
    foreachNotPreserved_1(t, "["+attrName+"]", (e:Element) => {
      let o:string=null;
      const m:[boolean, string]=([mappings.TryGetValue(e.getAttribute(attrName).toLowerCase(), {get:() => o, set:(v:string) => {
        o=v;
      }}), o]as [boolean, string]);
      if(m[0])e.setAttribute(attrName, m[1]);
    });
  };
  run("ws-hole");
  run("ws-replace");
  run("ws-attr");
  run("ws-onafterrender");
  run("ws-var");
  foreachNotPreserved_1(t, "[ws-on]", (e:Element) => {
    e.setAttribute("ws-on", concat_1(" ", ((map_5<string, string>((x:string) => {
      const a:string[]=SplitChars_1(((x as any)as string), [":"], 1);
      let o:string=null;
      const m:[boolean, string]=([mappings.TryGetValue(get_1<string>(a, 1), {get:() => o, set:(v:string) => {
        o=v;
      }}), o]as [boolean, string]);
      return m[0]?get_1<string>(a, 0)+":"+m[1]:x;
    }, SplitChars_1((((e.getAttribute("ws-on"))as any)as string), [" "], 1)))as IEnumerable<string>)));
  });
  foreachNotPreserved_1(t, "[ws-attr-holes]", (e:Element) => {
    const holeAttrs:string[]=SplitChars_1((((e.getAttribute("ws-attr-holes"))as any)as string), [" "], 1);
    for(let i=0, _1=holeAttrs.length-1|0;i<=_1;i++){
      const attrName:string=get_1<string>(holeAttrs, i);
      e.setAttribute(attrName, fold_1<{K:string,V:string}, string>((_2, _3) => {
        const a:[string, string]=KeyValue_1<string, string>(_3);
        return _2.replace(new RegExp("\\${"+a[0]+"}", "ig"), "${"+a[1]+"}");
      }, e.getAttribute(attrName), (mappings as IEnumerable<{K:string,V:string}>)));
    }
  });
}
function fill_1(fillWith:Element, p:Node, n:Node):void {
  while(true)
    {
      if(fillWith.hasChildNodes())n=p.insertBefore(fillWith.lastChild, n);
      else return;
    }
}
function convertAttrs_1(el:Element):void {
  const attrs:NamedNodeMap=el.attributes;
  const toRemove:(any)[]=[];
  const events:(any)[]=[];
  const holedAttrs:(any)[]=[];
  for(let i=0, _1=attrs.length-1|0;i<=_1;i++){
    const a:Attr=attrs.item(i);
    if(StartsWith_1((((a.nodeName)as any)as string), "ws-on")&&a.nodeName!="ws-onafterrender"&&a.nodeName!="ws-on"){
      toRemove.push(a.nodeName);
      events.push(string_1(a.nodeName, ((Some_1<number>("ws-on".length))as FSharpOption<number>), null)+":"+a.nodeValue.toLowerCase());
    }
    else if(!StartsWith_1((((a.nodeName)as any)as string), "ws-")&&(new RegExp(TextHoleRE_1())).test(a.nodeValue)){
      const this_1=new RegExp(TextHoleRE_1(), "g");
      a.nodeValue=a.nodeValue.replace(this_1, ((((_2, _3) =>"${"+_3.toLowerCase()+"}")as Function)as any));
      holedAttrs.push(a.nodeName);
    }
  }
  if(!(events.length==0))el.setAttribute("ws-on", concat_1(" ", (events as IEnumerable<string>)));
  if(!(holedAttrs.length==0))el.setAttribute("ws-attr-holes", concat_1(" ", (holedAttrs as IEnumerable<string>)));
  const lowercaseAttr=(name:string) => {
    const m:string=el.getAttribute(name);
    if(m==null){ }
    else el.setAttribute(name, m.toLowerCase());
  };
  lowercaseAttr("ws-hole");
  lowercaseAttr("ws-replace");
  lowercaseAttr("ws-attr");
  lowercaseAttr("ws-onafterrender");
  lowercaseAttr("ws-var");
  iter_3<string>((a_1:string) => {
    el.removeAttribute(a_1);
  }, toRemove);
}
function string_1(source:string, start:FSharpOption<number>, finish:FSharpOption<number>):string {
  if(start==null){
    if(finish!=null&&finish.$==1){
      const f=((finish as any)).$0;
      return(f as number)<0?"":source.slice(0, (f as number)+1|0);
    }
    else return"";
  }
  else if(finish==null)return source.slice(((((start as any)).$0)as number));
  else {
    const f_1=((finish as any)).$0;
    return(f_1 as number)<0?"":source.slice(((((start as any)).$0)as number), (f_1 as number)+1|0);
  }
}
function insufficientArg_1<T0>():T0 {
  throw((new ArgumentException("New_2", "The input sequence has an insufficient number of elements."))as Error);
}
function mapiInPlace_1<T0, T1>(f:((a:number, b:T0) => T1), arr:(T0)[]):(T1)[] {
  for(let i=0, _1=arr.length-1|0;i<=_1;i++)arr[i]=(((f(i, arr[i]))as any)as T0);
  return((arr as any)as (T1)[]);
}
function mapInPlace_3<T0, T1>(f:((a:T0) => T1), arr:(T0)[]):void {
  for(let i=0, _1=arr.length-1|0;i<=_1;i++)arr[i]=(((f(arr[i]))as any)as T0);
}
function nonNegative_1<T0>():T0 {
  throw((new ArgumentException("New_2", "The input must be non-negative."))as Error);
}
function insufficient_1<T0>():T0 {
  throw((new InvalidOperationException("New_2", "The input sequence has an insufficient number of elements."))as Error);
}
function arrContains_1<T0>(item:T0, arr:(T0)[]):boolean {
  let c:boolean=true;
  let i:number=0;
  const l:number=length_3<any>(((arr as any)as any[]));
  while(c&&i<l)
    if(Equals_1<T0>(arr[i], item))c=false;
    else i=i+1|0;
  return!c;
}
class KeyCollection<T0, T1>extends Object_1 {
  d:Dictionary<T0, T1>;
  GetEnumerator(){
    return((Get_2<T0>((((map_4<{K:T0,V:T1}, T0>((kvp:{K:T0,V:T1}) => kvp.K, ((this.d)as IEnumerable<{K:T0,V:T1}>)))as any)as IEnumerable<T0>)))as any);
  }
  constructor(d:Dictionary<T0, T1>){
    super();
    this.d=d;
  }
}
interface DocEmbedNode {
  Current:DocNode;
  Dirty:boolean;
}
interface DocTextNode {
  Text:Text;
  Dirty:boolean;
  Value:string;
}
function BatchUpdatesEnabled_1():boolean {
  return _c_11.BatchUpdatesEnabled;
}
function StartProcessor_1(procAsync):((a?:void) => void) {
  let st:number=0;
  function work(){
    const f=() => {
      const f_1=() => {
        const m:any=st;
        return m===1?(st=0,(((Zero_1())as any)as ((a:AsyncBody<void>) => void))):m===2?(st=1,work()):(((Zero_1())as any)as ((a:AsyncBody<void>) => void));
      };
      return(((Bind_2<any, any>(((procAsync as any)as ((a:AsyncBody<any>) => void)), (_1, _2) =>((((f_1 as any)as ((a:any) => ((a:AsyncBody<any>) => void))))(_1))(_2)))as any)as ((a:AsyncBody<void>) => void));
    };
    return(((Delay_1<any>((_1, _2) =>((((f as any)as ((a?:void) => ((a:AsyncBody<any>) => void))))(_1))(_2)))as any)as ((a:AsyncBody<void>) => void));
  }
  return() => {
    const m:any=st;
    if(m===0){
      st=1;
      Start_1((((work())as any)as ((a:AsyncBody<void>) => void)), ((null as any)as FSharpOption<CT>));
    }
    else m===1?st=2:void 0;
  };
}
function Choice1Of2_1<T0, T1>(Item:T0):FSharpChoice<T0, T1> {
  return{$:0, $0:Item};
}
function Choice2Of2_1<T0, T1>(Item:T1):FSharpChoice<T0, T1> {
  return{$:1, $0:Item};
}
interface Choice1Of2_1<T0, T1>{
  $:0;
  $0:T0;
}
interface Choice2Of2_1<T0, T1>{
  $:1;
  $0:T1;
}
type FSharpChoice<T0, T1> = (Choice1Of2_1<T0, T1> | Choice2Of2_1<T0, T1>)
function New_19<T0>(k:((a:Result<T0>) => void), ct:CT):AsyncBody<T0> {
  return{k:k, ct:ct};
}
interface AsyncBody<T0>{
  k:((a:Result<T0>) => void);
  ct:CT;
}
function No_1<T0>(Item:Error):Result<T0> {
  return{$:1, $0:Item};
}
function Ok_1<T0>(Item:T0):Result<T0> {
  return{$:0, $0:Item};
}
function Cc_1<T0>(Item:OperationCanceledException):Result<T0> {
  return{$:2, $0:Item};
}
interface Ok_1<T0>{
  $:0;
  $0:T0;
}
interface No_1<T0>{
  $:1;
  $0:Error;
}
interface Cc_1<T0>{
  $:2;
  $0:OperationCanceledException;
}
type Result<T0> = (Ok_1<T0> | No_1<T0> | Cc_1<T0>)
function StartTo_1<T0>(comp, k:((a:T0) => void)):void {
  StartWithContinuations_1<T0>(((comp as any)as ((a:AsyncBody<T0>) => void)), k, (e:Error) => {
    OnError_1(e);
  }, (v?) => { }, ((null as any)as FSharpOption<CT>));
}
function OnError_1(e:Error):void {
  console.log("WebSharper UI: Uncaught asynchronous exception", e);
}
function observer_1<T0>(h:((a:T0) => void)):IObserver<T0> {
  return{
    OnCompleted(){
      return void 0;
    }, 
    OnError(a?){
      return void 0;
    }, 
    OnNext(args:T0){
      return h(args);
    }
  };
}
class IndexOutOfRangeException extends Error {
  static New_1():IndexOutOfRangeException {
    return new IndexOutOfRangeException("New_1");
  }
  static New(message:string):IndexOutOfRangeException {
    return new IndexOutOfRangeException("New", message);
  }
  constructor(i:"New_1")
  constructor(i:"New", message:string)
  constructor(i, _1?){
    if(i=="New_1"){
      i="New";
      _1="Index was outside the bounds of the array.";
    }
    const message=_1;
    super(message);
  }
}
function New_17(DynElem:Element, DynFlags:number, DynNodes:(IAttrNode)[], OnAfterRender_2:FSharpOption<((a:Element) => void)>):Dyn {
  const _1={
    DynElem:DynElem, 
    DynFlags:DynFlags, 
    DynNodes:DynNodes
  };
  SetOptional(_1, "OnAfterRender", OnAfterRender_2);
  return _1;
}
interface Dyn {
  DynElem:Element;
  DynFlags:number;
  DynNodes:(IAttrNode)[];
  OnAfterRender?:((a:Element) => void);
}
function StringApply_1():((a:Var<string>) => [((a:Element) => void), ((a:Element) => ((a:FSharpOption<string>) => void)), (() => Snap<FSharpOption<string>>)]) {
  return _c_13.StringApply;
}
function BoolCheckedApply_1():((a:Var<boolean>) => [((a:Element) => void), ((a:Element) => ((a:FSharpOption<boolean>) => void)), (() => Snap<FSharpOption<boolean>>)]) {
  return _c_13.BoolCheckedApply;
}
function IntApplyUnchecked_1():((a:Var<number>) => [((a:Element) => void), ((a:Element) => ((a:FSharpOption<number>) => void)), (() => Snap<FSharpOption<number>>)]) {
  return _c_13.IntApplyUnchecked;
}
function FileApplyUnchecked_1():((a:Var<(any)[]>) => [((a:Element) => void), ((a:Element) => ((a:FSharpOption<(any)[]>) => void)), (() => Snap<FSharpOption<(any)[]>>)]) {
  return _c_13.FileApplyUnchecked;
}
function IntApplyChecked_1():((a:Var<CheckedInput<number>>) => [((a:Element) => void), ((a:Element) => ((a:FSharpOption<CheckedInput<number>>) => void)), (() => Snap<FSharpOption<CheckedInput<number>>>)]) {
  return _c_13.IntApplyChecked;
}
function ApplyValue_1<T0>(get_2:((a:Element) => FSharpOption<T0>), set_2:((a:Element) => ((a:T0) => void)), var_1:Var<T0>):[((a:Element) => void), ((a:Element) => ((a:FSharpOption<T0>) => void)), (() => Snap<FSharpOption<T0>>)] {
  let expectedValue:FSharpOption<T0>=null;
  return[(el:Element) => {
    const onChange=() => {
      var_1.UpdateMaybe((v:T0) => {
        let _1;
        expectedValue=get_2(el);
        return expectedValue!=null&&expectedValue.$==1&&(!Equals_1<T0>(((((expectedValue as any)).$0)as T0), v)&&(_1=[expectedValue, ((((expectedValue as any)).$0)as T0)],true))?_1[0]:null;
      });
    };
    el.addEventListener("change", onChange);
    el.addEventListener("input", onChange);
    el.addEventListener("keypress", onChange);
  }, (x:Element) => {
    const _1=set_2(x);
    return(_2) => _2==null?void 0:_1(((((_2 as any)).$0)as T0));
  }, Map_5<T0, FSharpOption<T0>>((v:T0) => expectedValue!=null&&expectedValue.$==1&&(Equals_1<T0>(((((expectedValue as any)).$0)as T0), v)&&true)?null:((Some_1<T0>(v))as FSharpOption<T0>), var_1.View)];
}
function StringSet_1():((a:Element) => ((a:string) => void)) {
  return _c_13.StringSet;
}
function StringGet_1():((a:Element) => FSharpOption<string>) {
  return _c_13.StringGet;
}
function StringListSet_1():((a:Element) => ((a:string[]) => void)) {
  return _c_13.StringListSet;
}
function StringListGet_1():((a:Element) => FSharpOption<string[]>) {
  return _c_13.StringListGet;
}
function DateTimeSetUnchecked_1():((a:Element) => ((a:number) => void)) {
  return _c_13.DateTimeSetUnchecked;
}
function DateTimeGetUnchecked_1():((a:Element) => FSharpOption<number>) {
  return _c_13.DateTimeGetUnchecked;
}
function FileApplyValue_1<T0>(get_2:((a:Element) => FSharpOption<T0>), set_2:((a:Element) => ((a:T0) => void)), var_1:Var<T0>):[((a:Element) => void), ((a:Element) => ((a:FSharpOption<T0>) => void)), (() => Snap<FSharpOption<T0>>)] {
  let expectedValue:FSharpOption<T0>=null;
  return[(el:Element) => {
    el.addEventListener("change", () => {
      var_1.UpdateMaybe((v:T0) => {
        let _1;
        expectedValue=get_2(el);
        return expectedValue!=null&&expectedValue.$==1&&(((((expectedValue as any)).$0)as T0)!==v&&(_1=[expectedValue, ((((expectedValue as any)).$0)as T0)],true))?_1[0]:null;
      });
    });
  }, (x:Element) => {
    const _1=set_2(x);
    return(_2) => _2==null?void 0:_1(((((_2 as any)).$0)as T0));
  }, Map_5<T0, FSharpOption<T0>>((v:T0) => expectedValue!=null&&expectedValue.$==1&&(Equals_1<T0>(((((expectedValue as any)).$0)as T0), v)&&true)?null:((Some_1<T0>(v))as FSharpOption<T0>), var_1.View)];
}
function FileSetUnchecked_1():((a:Element) => ((a:(any)[]) => void)) {
  return _c_13.FileSetUnchecked;
}
function FileGetUnchecked_1():((a:Element) => FSharpOption<(any)[]>) {
  return _c_13.FileGetUnchecked;
}
function IntSetUnchecked_1():((a:Element) => ((a:number) => void)) {
  return _c_13.IntSetUnchecked;
}
function IntGetUnchecked_1():((a:Element) => FSharpOption<number>) {
  return _c_13.IntGetUnchecked;
}
function IntSetChecked_1():((a:Element) => ((a:CheckedInput<number>) => void)) {
  return _c_13.IntSetChecked;
}
function IntGetChecked_1():((a:Element) => FSharpOption<CheckedInput<number>>) {
  return _c_13.IntGetChecked;
}
function FloatSetUnchecked_1():((a:Element) => ((a:number) => void)) {
  return _c_13.FloatSetUnchecked;
}
function FloatGetUnchecked_1():((a:Element) => FSharpOption<number>) {
  return _c_13.FloatGetUnchecked;
}
function FloatSetChecked_1():((a:Element) => ((a:CheckedInput<number>) => void)) {
  return _c_13.FloatSetChecked;
}
function FloatGetChecked_1():((a:Element) => FSharpOption<CheckedInput<number>>) {
  return _c_13.FloatGetChecked;
}
interface Anim_2<T0>{
  Compute:((a:number) => T0);
  Duration:number;
}
function Const_5<T0>(v:T0):{Compute:((a:number) => T0),Duration:number} {
  return Def_1<T0>(0, (t?) => v);
}
function UseAnimations_1():boolean {
  return _c_7.UseAnimations;
}
function Def_1<T0>(d:number, f:((a:number) => T0)):{Compute:((a:number) => T0),Duration:number} {
  return({Compute:f, Duration:d}as {Compute:((a:number) => T0),Duration:number});
}
function Actions_1(a:Anim_1):{Compute:((a:number) => void),Duration:number} {
  return ConcatActions_1(((choose_1<Animation_T, {Compute:((a:number) => void),Duration:number}>((a_1:Animation_T) => a_1.$==1?((Some_1<{Compute:((a:number) => void),Duration:number}>(((((a_1 as any)).$0)as {Compute:((a:number) => void),Duration:number})))as FSharpOption<{Compute:((a:number) => void),Duration:number}>):null, ToArray_4<Animation_T>(((a.$0)as AppendList<Animation_T>))))as IEnumerable<{Compute:((a:number) => void),Duration:number}>));
}
function Finalize_1(a:Anim_1):void {
  iter_3<Animation_T>((a_1:Animation_T) => {
    if(a_1.$==0)(((((a_1 as any)).$0)as ((a?:void) => void)))();
  }, ToArray_4<Animation_T>(((a.$0)as AppendList<Animation_T>)));
}
function ConcatActions_1(xs:IEnumerable<{Compute:((a:number) => void),Duration:number}>):{Compute:((a:number) => void),Duration:number} {
  const xs_1:({Compute:((a:number) => void),Duration:number})[]=ofSeqNonCopying_1<{Compute:((a:number) => void),Duration:number}>(xs);
  const m:number=length_3<any>(((xs_1 as any)as any[]));
  if(m===0)return Const_5<void>(void 0);
  else if(m===1)return get_1<{Compute:((a:number) => void),Duration:number}>(xs_1, 0);
  else {
    const dur:number=max_1(map_4<{Compute:((a:number) => void),Duration:number}, number>((anim:{Compute:((a:number) => void),Duration:number}) => anim.Duration, (xs_1 as IEnumerable<{Compute:((a:number) => void),Duration:number}>)));
    const xs_2:({Compute:((a:number) => void),Duration:number})[]=map_5<{Compute:((a:number) => void),Duration:number}, {Compute:((a:number) => void),Duration:number}>((x:{Compute:((a:number) => void),Duration:number}) => Prolong_1<void>(dur, x), xs_1);
    return Def_1<void>(dur, (t:number) => {
      iter_3<{Compute:((a:number) => void),Duration:number}>((anim:{Compute:((a:number) => void),Duration:number}) => {
        anim.Compute(t);
      }, xs_2);
    });
  }
}
function List_1(a:Anim_1):AppendList<Animation_T> {
  return((a.$0)as AppendList<Animation_T>);
}
function Prolong_1<T0>(nextDuration:number, anim:{Compute:((a:number) => T0),Duration:number}):{Compute:((a:number) => T0),Duration:number} {
  const comp:((a:number) => T0)=anim.Compute;
  const dur:number=anim.Duration;
  const last:LazyRecord<T0>=Create_5<T0>(() => anim.Compute(anim.Duration));
  return({Compute:(t:number) => t>=dur?last.f():comp(t), Duration:nextDuration}as {Compute:((a:number) => T0),Duration:number});
}
let _c_9=Lazy((_i) => {
  class $StartupCode_Abbrev_1 {
    static {
      _c_9=((_i(this))as any);
    }
    static counter:number;
    static {
      this.counter=0;
    }
  }
  return $StartupCode_Abbrev_1;
});
type _c_9 = InstanceType<typeof _c_9>
type $StartupCode_Abbrev = InstanceType<typeof _c_9>
function New_18(PreviousNodes:NodeSet_1, Top:DocElemNode):RunState {
  return{PreviousNodes:PreviousNodes, Top:Top};
}
interface RunState {
  PreviousNodes:NodeSet_1;
  Top:DocElemNode;
}
function get_Empty_3():NodeSet_1 {
  return((NodeSet_1(new HashSet<DocElemNode>("New")))as NodeSet_1);
}
function FindAll_1(doc:DocNode):NodeSet_1 {
  const q:(DocElemNode)[]=[];
  function recF(recI, _1){
    while(true)
      switch(recI){
        case 0:
          if(_1!=null&&_1.$==0){
            const b=((_1 as any)).$1;
            const a=((_1 as any)).$0;
            recF(0, (a as DocNode));
            _1=(b as DocNode);
          }
          else if(_1!=null&&_1.$==1){
            const el=((_1 as any)).$0;
            _1=(el as DocElemNode);
            recI=1;
          }
          else if(_1!=null&&_1.$==2){
            const em=((_1 as any)).$0;
            _1=((em as {Current:DocNode,Dirty:boolean})).Current;
          }
          else if(_1!=null&&_1.$==6){
            const x=(((((_1 as any)).$0)as {Els:((Node | DocNode))[],Dirty:boolean,Holes:(DocElemNode)[],Attrs:([Element, Dyn])[],Render?:((a:Element) => void),El?:Element})).Holes;
            return(((a_1) =>(a_2:(DocElemNode)[]) => {
              iter_3<DocElemNode>(a_1, a_2);
            })(loopEN))(x);
          }
          else return;
          break;
        case 1:
          q.push(_1);
          _1=_1.Children;
          recI=0;
          break;
      }
  }
  function loop(node:DocNode){
    return recF(0, node);
  }
  function loopEN(el:DocElemNode){
    return recF(1, el);
  }
  loop(doc);
  return((NodeSet_1(new HashSet<DocElemNode>("New_1", (q as IEnumerable<DocElemNode>))))as NodeSet_1);
}
function NodeSet_1(Item:HashSet<DocElemNode>):NodeSet_1 {
  return{$:0, $0:Item};
}
function Filter_2(f:((a:DocElemNode) => boolean), a:NodeSet_1):NodeSet_1 {
  return((NodeSet_1(Filter_3<DocElemNode>(f, ((a.$0)as HashSet<DocElemNode>))))as NodeSet_1);
}
function Except_3(a:NodeSet_1, a_1:NodeSet_1):NodeSet_1 {
  return((NodeSet_1(Except_5<DocElemNode>(((a.$0)as HashSet<DocElemNode>), ((a_1.$0)as HashSet<DocElemNode>))))as NodeSet_1);
}
function ToArray_3(a:NodeSet_1):(DocElemNode)[] {
  return ToArray_5<DocElemNode>(((a.$0)as HashSet<DocElemNode>));
}
function Intersect_2(a:NodeSet_1, a_1:NodeSet_1):NodeSet_1 {
  return((NodeSet_1(Intersect_3<DocElemNode>(((a.$0)as HashSet<DocElemNode>), ((a_1.$0)as HashSet<DocElemNode>))))as NodeSet_1);
}
interface NodeSet_NodeSet {
  $:0;
  $0:HashSet<DocElemNode>;
}
type NodeSet_1 = (NodeSet_NodeSet)
let _c_11=Lazy((_i) => {
  class Proxy_1 {
    static {
      _c_11=((_i(this))as any);
    }
    static BatchUpdatesEnabled:boolean;
    static {
      this.BatchUpdatesEnabled=true;
    }
  }
  return Proxy_1;
});
type _c_11 = InstanceType<typeof _c_11>
type Proxy = InstanceType<typeof _c_11>
class Updates_1 {
  c:(() => Snap<void>);
  s:Snap<void>;
  v:(() => Snap<void>);
  static Create(v:(() => Snap<void>)):Updates_1 {
    let var_1:Updates_1=null;
    var_1=Updates_1.New(v, null, () => {
      let c:Snap<void>=var_1.s;
      return(c as any)===null?(c=Copy_1(var_1.c()),var_1.s=c,WhenObsoleteRun_1<void>(c, () => {
        var_1.s=null;
      }),c):c;
    });
    return var_1;
  }
  static New(Current:(() => Snap<void>), Snap_1:Snap<void>, VarView:(() => Snap<void>)):Updates_1 {
    return Create_6(Updates_1, {
      c:Current, 
      s:Snap_1, 
      v:VarView
    });
  }
}
function New_20(IsCancellationRequested:boolean, Registrations:(((a?:void) => void))[]):CT {
  return{c:IsCancellationRequested, r:Registrations};
}
interface CT {
  c:boolean;
  r:(((a?:void) => void))[];
}
class Scheduler extends Object_1 {
  idle:boolean;
  robin:(((a?:void) => void))[];
  Fork(action:((a?:void) => void)):void {
    this.robin.push(action);
    this.idle?(this.idle=false,setTimeout(() => {
      this.tick();
    }, 0)):void 0;
  }
  tick():void {
    const t:number=Date.now();
    let loop:boolean=true;
    while(loop)
      if(this.robin.length===0){
        this.idle=true;
        loop=false;
      }
      else {
        ((((Dequeue_1(((this.robin)as any)))as any)as ((a?:void) => void)))();
        Date.now()-t>40?(setTimeout(() => {
          this.tick();
        }, 0),loop=false):void 0;
      }
  }
  constructor(){
    super();
    this.idle=true;
    this.robin=[];
  }
}
class OperationCanceledException extends Error {
  ct:{c:boolean,r:((() => void))[]};
  static New_1(ct:{c:boolean,r:((() => void))[]}):OperationCanceledException {
    return new OperationCanceledException("New_1", ct);
  }
  static New(message:string, inner:Error, ct:{c:boolean,r:((() => void))[]}):OperationCanceledException {
    return new OperationCanceledException("New", message, inner, ct);
  }
  constructor(i:"New_1", ct:{c:boolean,r:((() => void))[]})
  constructor(i:"New", message:string, inner:Error, ct:{c:boolean,r:((() => void))[]})
  constructor(i, _1?, _2?, _3?){
    let ct;
    if(i=="New_1"){
      ct=_1;
      i="New";
      _1="The operation was canceled.";
      _2=null;
      _3=ct;
    }
    const message=_1;
    const inner=_2;
    const ct_1=_3;
    super(message);
    ((this as any)).inner=inner;
    this.ct=ct_1;
  }
}
interface Union1Of2<T0, T1>{
  $:0;
  $0:T0;
}
interface Union2Of2<T0, T1>{
  $:1;
  $0:T1;
}
let _c_13=Lazy((_i) => {
  class Client_1 {
    static {
      _c_13=((_i(this))as any);
    }
    static FloatApplyChecked:((a:Var<CheckedInput<number>>) => [((a:Element) => void), ((a:Element) => ((a:FSharpOption<CheckedInput<number>>) => void)), (() => Snap<FSharpOption<CheckedInput<number>>>)]);
    static FloatGetChecked:((a:Element) => FSharpOption<CheckedInput<number>>);
    static FloatSetChecked:((a:Element) => ((a:CheckedInput<number>) => void));
    static FloatApplyUnchecked:((a:Var<number>) => [((a:Element) => void), ((a:Element) => ((a:FSharpOption<number>) => void)), (() => Snap<FSharpOption<number>>)]);
    static FloatGetUnchecked:((a:Element) => FSharpOption<number>);
    static FloatSetUnchecked:((a:Element) => ((a:number) => void));
    static IntApplyChecked:((a:Var<CheckedInput<number>>) => [((a:Element) => void), ((a:Element) => ((a:FSharpOption<CheckedInput<number>>) => void)), (() => Snap<FSharpOption<CheckedInput<number>>>)]);
    static IntGetChecked:((a:Element) => FSharpOption<CheckedInput<number>>);
    static IntSetChecked:((a:Element) => ((a:CheckedInput<number>) => void));
    static IntApplyUnchecked:((a:Var<number>) => [((a:Element) => void), ((a:Element) => ((a:FSharpOption<number>) => void)), (() => Snap<FSharpOption<number>>)]);
    static IntGetUnchecked:((a:Element) => FSharpOption<number>);
    static IntSetUnchecked:((a:Element) => ((a:number) => void));
    static FileApplyUnchecked:((a:Var<(any)[]>) => [((a:Element) => void), ((a:Element) => ((a:FSharpOption<(any)[]>) => void)), (() => Snap<FSharpOption<(any)[]>>)]);
    static FileGetUnchecked:((a:Element) => FSharpOption<(any)[]>);
    static FileSetUnchecked:((a:Element) => ((a:(any)[]) => void));
    static DateTimeApplyUnchecked:((a:Var<number>) => [((a:Element) => void), ((a:Element) => ((a:FSharpOption<number>) => void)), (() => Snap<FSharpOption<number>>)]);
    static DateTimeGetUnchecked:((a:Element) => FSharpOption<number>);
    static DateTimeSetUnchecked:((a:Element) => ((a:number) => void));
    static StringListApply:((a:Var<string[]>) => [((a:Element) => void), ((a:Element) => ((a:FSharpOption<string[]>) => void)), (() => Snap<FSharpOption<string[]>>)]);
    static StringListGet:((a:Element) => FSharpOption<string[]>);
    static StringListSet:((a:Element) => ((a:string[]) => void));
    static StringApply:((a:Var<string>) => [((a:Element) => void), ((a:Element) => ((a:FSharpOption<string>) => void)), (() => Snap<FSharpOption<string>>)]);
    static StringGet:((a:Element) => FSharpOption<string>);
    static StringSet:((a:Element) => ((a:string) => void));
    static BoolCheckedApply:((a:Var<boolean>) => [((a:Element) => void), ((a:Element) => ((a:FSharpOption<boolean>) => void)), (() => Snap<FSharpOption<boolean>>)]);
    static EmptyAttr:Attr_T;
    static {
      this.EmptyAttr=null;
      this.BoolCheckedApply=(var_1:Var<boolean>) =>([(el:Element) => {
        el.addEventListener("change", () => var_1.Get()!=((el as any)).checked?var_1.Set(((el as any)).checked):void 0);
      }, (_1:Element) =>(_2:FSharpOption<boolean>) => _2!=null&&_2.$==1?void(((_1 as any)).checked=(((((_2 as any)).$0)as boolean)as any)):void 0, Map_5<boolean, FSharpOption<boolean>>(Some_1, var_1.View)]as [((a:Element) => void), ((a:Element) => ((a:FSharpOption<boolean>) => void)), (() => Snap<FSharpOption<boolean>>)]);
      this.StringSet=(el:Element) =>(s_8:string) => {
        ((el as any)).value=(s_8 as any);
      };
      this.StringGet=(el:Element) =>((Some_1<string>(((el as any)).value))as FSharpOption<string>);
      const g:((a:Element) => FSharpOption<string>)=StringGet_1();
      const s:((a:Element) => ((a:string) => void))=StringSet_1();
      this.StringApply=(v:Var<string>) => ApplyValue_1<string>(g, s, v);
      this.StringListSet=(el:Element) =>(s_8:string[]) => {
        const options_=((((el as any)as HTMLSelectElement)as any)).options;
        for(let i=0, _1=(((options_ as any)as HTMLCollection)).length-1|0;i<=_1;i++){
          const option=(((options_ as any)as HTMLCollection)).item(i);
          (((option as any)as HTMLOptionElement)).selected=arrContains_1<string>((((option as any)as HTMLOptionElement)).value, s_8);
        }
      };
      this.StringListGet=(el:Element) => {
        const selectedOptions=((((el as any)as HTMLSelectElement)as any)).selectedOptions;
        const a=[];
        for(const i of Iter_2(range_1<number>(0, (((selectedOptions as any)as HTMLCollection)).length-1|0))){
          const option:HTMLOptionElement=((((((selectedOptions as any)as HTMLCollection)).item(i))as any)as HTMLOptionElement);
          a.push(option.value);
        }
        return Some_1(a);
      };
      const g_1:((a:Element) => FSharpOption<string[]>)=StringListGet_1();
      const s_1:((a:Element) => ((a:string[]) => void))=StringListSet_1();
      this.StringListApply=(v:Var<string[]>) => ApplyValue_1<string[]>(g_1, s_1, v);
      this.DateTimeSetUnchecked=(el:Element) =>(i:number) => {
        ((el as any)).value=(((new Date(i)).toLocaleString())as any);
      };
      this.DateTimeGetUnchecked=(el:Element) => {
        let o:number, m:[boolean, number];
        const s_8:string=((el as any)).value;
        if(isBlank_1(s_8))return((Some_1<number>(CreateUnchecked_1(1, 1, 1, 0, 0, 0, 0)))as FSharpOption<number>);
        else {
          o=0;
          const m_1:FSharpOption<number>=TryParse_5(s_8);
          m=([m_1!=null&&m_1.$==1&&(o=((((((m_1 as any)).$0)as number)as any)as number),true), o]as [boolean, number]);
          return m[0]?((Some_1<number>(m[1]))as FSharpOption<number>):null;
        }
      };
      const g_2:((a:Element) => FSharpOption<number>)=DateTimeGetUnchecked_1();
      const s_2:((a:Element) => ((a:number) => void))=DateTimeSetUnchecked_1();
      this.DateTimeApplyUnchecked=(v:Var<number>) => ApplyValue_1<number>(g_2, s_2, v);
      this.FileSetUnchecked=(el?) =>(i?) => void 0;
      this.FileGetUnchecked=(el:Element) => {
        const files:FileList=((el as any)).files;
        const a=[];
        for(const i of Iter_2(range_1<number>(0, files.length-1|0)))a.push(files.item(i));
        return Some_1(a);
      };
      const g_3:((a:Element) => FSharpOption<(any)[]>)=FileGetUnchecked_1();
      const s_3:((a:Element) => ((a:(any)[]) => void))=FileSetUnchecked_1();
      this.FileApplyUnchecked=(v:Var<(any)[]>) => FileApplyValue_1<File[]>(g_3, s_3, v);
      this.IntSetUnchecked=(el:Element) =>(i:number) => {
        ((el as any)).value=((String(i))as any);
      };
      this.IntGetUnchecked=(el:Element) => {
        const s_8:string=((el as any)).value;
        if(isBlank_1(s_8))return((Some_1<number>(0))as FSharpOption<number>);
        else {
          const pd:number=+(s_8 as any);
          return pd!==pd>>0?null:((Some_1<number>(pd))as FSharpOption<number>);
        }
      };
      const g_4:((a:Element) => FSharpOption<number>)=IntGetUnchecked_1();
      const s_4:((a:Element) => ((a:number) => void))=IntSetUnchecked_1();
      this.IntApplyUnchecked=(v:Var<number>) => ApplyValue_1<number>(g_4, s_4, v);
      this.IntSetChecked=(el:Element) =>(i:CheckedInput<number>) => {
        const i_1:string=i.Input;
        return((el as any)).value!=i_1?void(((el as any)).value=(i_1 as any)):void 0;
      };
      this.IntGetChecked=(el:Element) => {
        let _1, o:number;
        const s_8:string=((el as any)).value;
        if(isBlank_1(s_8))_1=(((el as any)).checkValidity?((el as any)).checkValidity():true)?((CheckedInput_1.Blank<number>(s_8))as CheckedInput<number>):((CheckedInput_1.Invalid<number>(s_8))as CheckedInput<number>);
        else {
          o=0;
          const m:[boolean, number]=([TryParse_3(s_8, {get:() => o, set:(v:number) => {
            o=v;
          }}), o]as [boolean, number]);
          _1=m[0]?((CheckedInput_1.Valid<number>(m[1], s_8))as CheckedInput<number>):((CheckedInput_1.Invalid<number>(s_8))as CheckedInput<number>);
        }
        return Some_1(_1);
      };
      const g_5:((a:Element) => FSharpOption<CheckedInput<number>>)=IntGetChecked_1();
      const s_5:((a:Element) => ((a:CheckedInput<number>) => void))=IntSetChecked_1();
      this.IntApplyChecked=(v:Var<CheckedInput<number>>) => ApplyValue_1<CheckedInput<number>>(g_5, s_5, v);
      this.FloatSetUnchecked=(el:Element) =>(i:number) => {
        ((el as any)).value=((String(i))as any);
      };
      this.FloatGetUnchecked=(el:Element) => {
        const s_8:string=((el as any)).value;
        if(isBlank_1(s_8))return((Some_1<number>(0))as FSharpOption<number>);
        else {
          const pd:number=+(s_8 as any);
          return isNaN((pd as any))?null:((Some_1<number>(pd))as FSharpOption<number>);
        }
      };
      const g_6:((a:Element) => FSharpOption<number>)=FloatGetUnchecked_1();
      const s_6:((a:Element) => ((a:number) => void))=FloatSetUnchecked_1();
      this.FloatApplyUnchecked=(v:Var<number>) => ApplyValue_1<number>(g_6, s_6, v);
      this.FloatSetChecked=(el:Element) =>(i:CheckedInput<number>) => {
        const i_1:string=i.Input;
        return((el as any)).value!=i_1?void(((el as any)).value=(i_1 as any)):void 0;
      };
      this.FloatGetChecked=(el:Element) => {
        let _1;
        const s_8:string=((el as any)).value;
        if(isBlank_1(s_8))_1=(((el as any)).checkValidity?((el as any)).checkValidity():true)?((CheckedInput_1.Blank<number>(s_8))as CheckedInput<number>):((CheckedInput_1.Invalid<number>(s_8))as CheckedInput<number>);
        else {
          const i:number=+(s_8 as any);
          _1=isNaN((i as any))?((CheckedInput_1.Invalid<number>(s_8))as CheckedInput<number>):((CheckedInput_1.Valid<number>(i, s_8))as CheckedInput<number>);
        }
        return Some_1(_1);
      };
      const g_7:((a:Element) => FSharpOption<CheckedInput<number>>)=FloatGetChecked_1();
      const s_7:((a:Element) => ((a:CheckedInput<number>) => void))=FloatSetChecked_1();
      this.FloatApplyChecked=(v:Var<CheckedInput<number>>) => ApplyValue_1<CheckedInput<number>>(g_7, s_7, v);
    }
  }
  return Client_1;
});
type _c_13 = InstanceType<typeof _c_13>
type Client = InstanceType<typeof _c_13>
class EventQ extends TemplateHole {
  name:string;
  key:string;
  fillWith;
  get Value(){
    return this.fillWith;
  }
  get Name():string {
    return this.name;
  }
}
class AfterRender_1 extends TemplateHole {
  name:string;
  fillWith:((a:Element) => void);
  get Value():((a:Element) => void) {
    return this.fillWith;
  }
  get Name():string {
    return this.name;
  }
}
class AfterRenderQ extends TemplateHole {
  name:string;
  key:string;
  fillWith;
  get Value(){
    return this.fillWith;
  }
  get Name():string {
    return this.name;
  }
}
class VarDomElement extends TemplateHole {
  name:string;
  fillWith:Var<FSharpOption<Element>>;
  get Value():Var<FSharpOption<Element>> {
    return this.fillWith;
  }
  get Name():string {
    return this.name;
  }
}
class ValueCollection<T0, T1>extends Object_1 {
  d:Dictionary<T0, T1>;
  GetEnumerator(){
    return((Get_2<T1>((((map_4<{K:T0,V:T1}, T1>((kvp:{K:T0,V:T1}) => kvp.V, ((this.d)as IEnumerable<{K:T0,V:T1}>)))as any)as IEnumerable<T1>)))as any);
  }
  constructor(d:Dictionary<T0, T1>){
    super();
    this.d=d;
  }
}
let _c_15=Lazy((_i) => {
  class $StartupCode_DomUtility_1 {
    static {
      _c_15=((_i(this))as any);
    }
    static defaultWrap:[number, string, string];
    static wrapMap:{[a:string]:[number, string, string]};
    static rhtml:RegExp;
    static rtagName:RegExp;
    static rxhtmlTag:RegExp;
    static {
      this.rxhtmlTag=new RegExp("<(?!area|br|col|embed|hr|img|input|link|meta|param)(([\\w:]+)[^>]*)\\/>", "gi");
      this.rtagName=new RegExp("<([\\w:]+)");
      this.rhtml=new RegExp("<|&#?\\w+;");
      const table:[number, string, string]=([1, "<table>", "</table>"]as [number, string, string]);
      this.wrapMap=Object.fromEntries([(["option", ([1, "<select multiple='multiple'>", "</select>"]as [number, string, string])]as [string, [number, string, string]]), (["legend", ([1, "<fieldset>", "</fieldset>"]as [number, string, string])]as [string, [number, string, string]]), (["area", ([1, "<map>", "</map>"]as [number, string, string])]as [string, [number, string, string]]), (["param", ([1, "<object>", "</object>"]as [number, string, string])]as [string, [number, string, string]]), (["thead", table]as [string, [number, string, string]]), (["tbody", table]as [string, [number, string, string]]), (["tfoot", table]as [string, [number, string, string]]), (["tr", ([2, "<table><tbody>", "</tbody></table>"]as [number, string, string])]as [string, [number, string, string]]), (["col", ([2, "<table><colgroup>", "</colgoup></table>"]as [number, string, string])]as [string, [number, string, string]]), (["td", ([3, "<table><tbody><tr>", "</tr></tbody></table>"]as [number, string, string])]as [string, [number, string, string]])]);
      this.defaultWrap=([0, "", ""]as [number, string, string]);
    }
  }
  return $StartupCode_DomUtility_1;
});
type _c_15 = InstanceType<typeof _c_15>
type $StartupCode_DomUtility = InstanceType<typeof _c_15>
function Append_3<T0>(x:AppendList<T0>, y:AppendList<T0>):AppendList<T0> {
  return x.$==0?y:y.$==0?x:({
    $:2, 
    $0:x, 
    $1:y
  }as AppendList<T0>);
}
function ToArray_4<T0>(xs:AppendList<T0>):(T0)[] {
  const out:(T0)[]=[];
  function loop(xs_1:AppendList<T0>){
    while(true)
      {
        if(xs_1.$==1)return out.push(((((xs_1 as any)).$0)as T0));
        else if(xs_1.$==2){
          const y=((xs_1 as any)).$1;
          const x=((xs_1 as any)).$0;
          loop((x as AppendList<T0>));
          xs_1=(y as AppendList<T0>);
        }
        else return xs_1.$==3?iter_3<T0>((v:T0) => {
          out.push(v);
        }, ((((xs_1 as any)).$0)as (T0)[])):void 0;
      }
  }
  loop(xs);
  return out.slice(0);
}
function Concat_3<T0>(xs:IEnumerable<AppendList<T0>>):AppendList<T0> {
  const x=ofSeqNonCopying_1<AppendList<T0>>(xs);
  return TreeReduce_1<AppendList<T0>>(Empty_4(), Append_3, x);
}
function Empty_4():AppendList<any> {
  return _c_19.Empty;
}
function Single_1<T0>(x:T0):AppendList<T0> {
  return({$:1, $0:x}as AppendList<T0>);
}
let _c_17=Lazy((_i) => {
  class $StartupCode_Concurrency_1 {
    static {
      _c_17=((_i(this))as any);
    }
    static GetCT:((a:AsyncBody<CT>) => void);
    static Zero:((a:AsyncBody<void>) => void);
    static defCTS:[CancellationTokenSource];
    static scheduler:Scheduler;
    static noneCT:CT;
    static {
      this.noneCT=New_20(false, []);
      this.scheduler=new Scheduler();
      this.defCTS=([new CancellationTokenSource()]as [CancellationTokenSource]);
      this.Zero=Return_1<void>(void 0);
      this.GetCT=(c:AsyncBody<CT>) => {
        c.k(((Ok_1<CT>(c.ct))as Result<CT>));
      };
    }
  }
  return $StartupCode_Concurrency_1;
});
type _c_17 = InstanceType<typeof _c_17>
type $StartupCode_Concurrency = InstanceType<typeof _c_17>
function Clear_1(a):void {
  a.splice(0, length_3<any>(((((a as any)as (any)[])as any)as any[])));
}
function Dequeue_1(queue){
  if(length_3<any>(((((queue as any)as (any)[])as any)as any[]))===0)throw((new InvalidOperationException("New_2", "Queue empty."))as Error);
  return(((queue as any)as (any)[])).shift();
}
class InvalidOperationException extends Error {
  static New_2(message:string):InvalidOperationException {
    return new InvalidOperationException("New_2", message);
  }
  static New(message:string, innerExn:Error):InvalidOperationException {
    return new InvalidOperationException("New", message, innerExn);
  }
  constructor(i:"New_2", message:string)
  constructor(i:"New", message:string, innerExn:Error)
  constructor(i, _1?, _2?){
    let message;
    if(i=="New_2"){
      message=_1;
      i="New";
      _1=message;
      _2=null;
    }
    const message_1=_1;
    const innerExn=_2;
    super(message_1);
    ((this as any)).inner=innerExn;
  }
}
function isBlank_1(s:string):boolean {
  return forall_5(IsWhiteSpace_1, s);
}
class KeyNotFoundException extends Error {
  static New_1():KeyNotFoundException {
    return new KeyNotFoundException("New_1");
  }
  static New(message:string):KeyNotFoundException {
    return new KeyNotFoundException("New", message);
  }
  constructor(i:"New_1")
  constructor(i:"New", message:string)
  constructor(i, _1?){
    if(i=="New_1"){
      i="New";
      _1="The given key was not present in the dictionary.";
    }
    const message=_1;
    super(message);
  }
}
function Filter_3<T0>(ok:((a:T0) => boolean), set_2:HashSet<T0>):HashSet<T0> {
  return new HashSet<T0>("New_1", ((filter_5<T0>(ok, ToArray_5<T0>(set_2)))as IEnumerable<T0>));
}
function Except_5<T0>(excluded:HashSet<T0>, included:HashSet<T0>):HashSet<T0> {
  const set_2:HashSet<T0>=new HashSet<T0>("New_1", ((ToArray_5<T0>(included))as IEnumerable<T0>));
  set_2.ExceptWith(((ToArray_5<T0>(excluded))as IEnumerable<T0>));
  return set_2;
}
function ToArray_5<T0>(set_2:HashSet<T0>):(T0)[] {
  const arr:(T0)[]=create_1<T0>(set_2.Count, void 0);
  set_2.CopyTo(arr, 0);
  return arr;
}
function Intersect_3<T0>(a:HashSet<T0>, b:HashSet<T0>):HashSet<T0> {
  const set_2:HashSet<T0>=new HashSet<T0>("New_1", ((ToArray_5<T0>(a))as IEnumerable<T0>));
  set_2.IntersectWith(((ToArray_5<T0>(b))as IEnumerable<T0>));
  return set_2;
}
class CancellationTokenSource extends Object_1 {
  init:number;
  c:boolean;
  pending:FSharpOption<any>;
  r:(((a?:void) => void))[];
  constructor(){
    super();
    this.c=false;
    this.pending=null;
    this.r=[];
    this.init=1;
  }
}
function IsWhiteSpace_1(c:string):boolean {
  return c.match(new RegExp("\\s"))!==null;
}
function CreateUnchecked_1(y:number, mo:number, d:number, h:number, m:number, s:number, ms:number):number {
  const d_1=new Date(y, mo-1, d, h, m, s, ms);
  if(y<99)d_1.setFullYear(y);
  return d_1.getTime();
}
function TryParse_5(s:string):FSharpOption<number> {
  const d:number=Date.parse(s);
  return isNaN((d as any))?null:((Some_1<number>(d))as FSharpOption<number>);
}
function TryParse_4<T0>(s:string, min:T0, max_2:T0, r:(any | any)):boolean {
  const x:number=+(s as any);
  const ok:boolean=x===x-x%1&&x>=((min as any)as number)&&x<=((max_2 as any)as number);
  r.set(ok?((x as any)as T0):((0 as any)as T0));
  return ok;
}
function Children_1(elem:Element, delims:FSharpOption<[Node, Node]>):DomNodes_1 {
  let n:Node;
  if(delims!=null&&delims.$==1){
    const rdelim:Node=(((((delims as any)).$0)as [Node, Node]))[1];
    const a:Node[]=[];
    n=(((((delims as any)).$0)as [Node, Node]))[0].nextSibling;
    while(n!==rdelim)
      {
        a.push(n);
        n=n.nextSibling;
      }
    return((DomNodes_1(((a as any)as Node[])))as DomNodes_1);
  }
  else {
    const _1=elem.childNodes.length;
    const o:NodeList=elem.childNodes;
    return((DomNodes_1(init_7<Node>(_1, (i:number) => o[i])))as DomNodes_1);
  }
}
function Except_4(a:DomNodes_1, a_1:DomNodes_1):DomNodes_1 {
  const excluded=a.$0;
  return DomNodes_1(filter_5<Node>((n:Node) => forall_4<Node>((k:Node) =>!(n===k), (excluded as Node[])), ((a_1.$0)as Node[])));
}
function Iter_1(f:((a:Node) => void), a:DomNodes_1):void {
  iter_3<Node>(f, ((a.$0)as Node[]));
}
function DocChildren_1(node:DocElemNode):DomNodes_1 {
  const q:Node[]=[];
  function loop(doc:DocNode){
    while(true)
      {
        if(doc!=null&&doc.$==2){
          const d=((doc as any)).$0;
          doc=((d as {Current:DocNode,Dirty:boolean})).Current;
        }
        else if(doc!=null&&doc.$==1)return q.push((((((((doc as any)).$0)as DocElemNode)).El)as Node));
        else if(doc==null)return;
        else if(doc!=null&&doc.$==5)return q.push((((((doc as any)).$0)as Text)as Node));
        else if(doc!=null&&doc.$==4)return q.push((((((((doc as any)).$0)as {Text:Text,Dirty:boolean,Value:string})).Text)as Node));
        else if(doc!=null&&doc.$==6){
          const x=(((((doc as any)).$0)as {Els:((Node | DocNode))[],Dirty:boolean,Holes:(DocElemNode)[],Attrs:([Element, Dyn])[],Render?:((a:Element) => void),El?:Element})).Els;
          return(((a_1) =>(a_2:((Node | DocNode))[]) => {
            iter_3<(Node | DocNode)>(a_1, a_2);
          })((a_1:(Node | DocNode)) => {
            if(a_1==null||a_1.constructor===Object)loop(((a_1 as any)as DocNode));
            else q.push(((a_1 as any)as Node));
          }))(x);
        }
        else {
          const b=((doc as any)).$1;
          const a=((doc as any)).$0;
          loop((a as DocNode));
          doc=(b as DocNode);
        }
      }
  }
  loop(node.Children);
  return((DomNodes_1(ofSeqNonCopying_1<Node>((q as IEnumerable<Node>))))as DomNodes_1);
}
function DomNodes_1(Item:Node[]):DomNodes_1 {
  return{$:0, $0:Item};
}
interface DomNodes_DomNodes {
  $:0;
  $0:Node[];
}
type DomNodes_1 = (DomNodes_DomNodes)
function Create_5<T0>(f:((a?:void) => T0)):LazyRecord<T0> {
  return(((New_21(false, f, ((forceLazy_1 as any)as ((a?:void) => T0))))as any)as LazyRecord<T0>);
}
function forceLazy_1<T0>():T0 {
  const v=((((this.v)as any)as ((a?:void) => any)))();
  this.c=true;
  this.v=((v as any)as T0);
  this.f=((cachedLazy_1 as any)as ((a?:void) => any));
  return((v as any)as T0);
}
function cachedLazy_1<T0>():(((a?:void) => any) | any) {
  return this.v;
}
let _c_19=Lazy((_i) => {
  class $StartupCode_AppendList_1 {
    static {
      _c_19=((_i(this))as any);
    }
    static Empty:AppendList<any>;
    static {
      this.Empty=({$:0}as AppendList<any>);
    }
  }
  return $StartupCode_AppendList_1;
});
type _c_19 = InstanceType<typeof _c_19>
type $StartupCode_AppendList = InstanceType<typeof _c_19>
function New_21<T0>(created:boolean, evalOrVal:(((a?:void) => T0) | T0), force:((a?:void) => T0)):LazyRecord<T0> {
  return{
    c:created, 
    v:evalOrVal, 
    f:force
  };
}
interface LazyRecord<T0>{
  c:boolean;
  v:(((a?:void) => T0) | T0);
  f:((a?:void) => T0);
}
Main_1();
type isIDisposable_1 = any
type Main_1 = any
type restoreTheme_1 = any
type Class_1 = any
type Handler_1 = any
type toggleTheme_1 = any
type themeLabel_1 = any
type LoadLocalTemplates_1 = any
type greetingDemo_1 = any
type dataflowDemo_1 = any
type listDemo_1 = any
type animationDemo_1 = any
type formDemo_1 = any
type popoverDemo_1 = any
type templateDemo_1 = any
type RunTests_1 = any
type VarTest_1 = any
type ViewTest_1 = any
type ListModelTest_1 = any
type SerializerTest_1 = any
type EltTest_1 = any
type InputTest_1 = any
type AttrTest_1 = any
type DocTest_1 = any
type LensAndSubmitterTest_1 = any
type themeStorageKey_1 = any
type theme_1 = any
type applyTheme_1 = any
type Map_5 = any
type Trim_1 = any
type formField_1 = any
type DynamicClassPred_1 = any
type Map2_2 = any
type SubstringChecked_1 = any
type Create_3 = any
type ofArray_1 = any
type New_11 = any
type length_2 = any
type filter_3 = any
type Join_2 = any
type MapCached_1 = any
type Sequence_2 = any
type MapSeqCachedBy_1 = any
type get_Double_1 = any
type Simple_1 = any
type Exit_1 = any
type Enter_1 = any
type Create_4 = any
type AnimatedStyle_1 = any
type New_12 = any
type New_13 = any
type planText_1 = any
type length_3 = any
type DynamicStyle_1 = any
type toSafe_1 = any
type NamedTemplate_1 = any
type mount_1 = any
type afterUpdate_1 = any
type Return_1 = any
type Bind_2 = any
type Sleep_1 = any
type Delay_1 = any
type trigger_1 = any
type unmount_1 = any
type isChecked_1 = any
type selectedIndices_1 = any
type range_1 = any
type ClassPred_1 = any
type AddClass_1 = any
type RemoveClass_1 = any
type Dynamic_2 = any
type Animated_1 = any
type Style_1 = any
type Prop_1 = any
type DynamicProp_1 = any
type Dynamic_3 = any
type DynamicBool_1 = any
type Value_1 = any
type ValueWith_1 = any
type StringApply_1 = any
type Checked_1 = any
type BoolCheckedApply_1 = any
type IntValueUnchecked_1 = any
type IntApplyUnchecked_1 = any
type FileValue_1 = any
type FileApplyUnchecked_1 = any
type IntValue_1 = any
type IntApplyChecked_1 = any
type AppendTree_1 = any
type DynamicCustom_1 = any
type OnAfterRender_1 = any
type FailWith_1 = any
type init_4 = any
type toStr_1 = any
type KeyValue_1 = any
type Get_2 = any
type Equals_1 = any
type arrayEquals_1 = any
type dateEquals_1 = any
type get_1 = any
type Hash_1 = any
type hashString_1 = any
type hashArray_1 = any
type hashObject_1 = any
type Compare_1 = any
type compareArrays_1 = any
type compareDates_1 = any
type hashMix_1 = any
type LocalTemplatesLoaded_1 = any
type set_LocalTemplatesLoaded_1 = any
type LoadNestedTemplates_1 = any
type LoadedTemplates_1 = any
type LoadedTemplateFile_1 = any
type FakeRootSingle_1 = any
type FakeRoot_1 = any
type FakeRootFromHTMLTemplate_1 = any
type PrepareTemplateStrict_1 = any
type head_2 = any
type ChildrenTemplate_1 = any
type convertTextNode_1 = any
type string_1 = any
type failNotLoaded_1 = any
type fillTextHole_1 = any
type removeHolesExcept_1 = any
type fillInstanceAttrs_1 = any
type mapHoles_1 = any
type fill_1 = any
type ParseHTMLIntoFakeRoot_1 = any
type foreachNotPreserved_1 = any
type SplitChars_1 = any
type StartsWith_1 = any
type convertAttrs_1 = any
type PrepareSingleTemplate_1 = any
type InlineTemplate_1 = any
type append_2 = any
type GlobalHoles_1 = any
type IterSelector_1 = any
type ChildrenArray_1 = any
type Insert_1 = any
type Updates_2 = any
type LinkElement_1 = any
type Empty_3 = any
type Int_1 = any
type InsertBeforeDelim_1 = any
type tryFindIndex_2 = any
type set_1 = any
type choose_1 = any
type foreachNotPreservedwsDOM_1 = any
type iter_3 = any
type Sink_1 = any
type TextHoleRE_1 = any
type foldBack_1 = any
type Map3_2 = any
type concat_1 = any
type TreeReduce_1 = any
type Const_3 = any
type Map2Unit_2 = any
type IterSelectorDoc_1 = any
type CreateTextNode_1 = any
type UpdateTextNode_1 = any
type ofSeqNonCopying_1 = any
type mapi_1 = any
type CreateRunState_1 = any
type get_UseAnimations_1 = any
type BatchUpdatesEnabled_1 = any
type StartProcessor_1 = any
type PerformAnimatedUpdate_1 = any
type PerformSyncUpdate_1 = any
type exists_3 = any
type filter_4 = any
type append_3 = any
type ofSeq_2 = any
type CreateEmbedNode_1 = any
type Bind_3 = any
type UpdateEmbedNode_1 = any
type MapSeqCached_1 = any
type findIndex_1 = any
type contains_1 = any
type LinkPrevElement_1 = any
type CreateDelimitedRunState_1 = any
type NewFromSeq_1 = any
type EmptyAttr_1 = any
type New_14 = any
type TestCategory_2 = any
type Test_1 = any
type GetAsync_1 = any
type ConstAsync_1 = any
type MapCachedBy_2 = any
type MapAsync_3 = any
type MapAsync2_1 = any
type Apply_1 = any
type BindInner_1 = any
type UpdateWhile_1 = any
type SnapshotOn_2 = any
type FromContinuations_1 = any
type Get_3 = any
type WithInit_2 = any
type AwaitEvent_1 = any
type WithInitOption_2 = any
type init_5 = any
type get2D_1 = any
type nth_1 = any
type unfold_1 = any
type EncodeList_1 = any
type Id_2 = any
type DecodeList_1 = any
type map_3 = any
type sort_1 = any
type New_15 = any
type New_16 = any
type map_4 = any
type CreateOption_1 = any
type Id_3 = any
type CreateLazy_1 = any
type Map_6 = any
type Map2_3 = any
type Sequence_3 = any
type Join_3 = any
type CreateForeverAsync_1 = any
type MapCachedBy_3 = any
type MapAsync_4 = any
type JoinInner_2 = any
type SnapshotOn_3 = any
type WhenObsolete_1 = any
type WhenRun_1 = any
type WithInit_3 = any
type WithInitOption_3 = any
type WhenObsoleteRun_1 = any
type mapInPlace_2 = any
type ofSeq_3 = any
type JoinInner_3 = any
type scheduler_1 = any
type Map2Unit_3 = any
type Map3_3 = any
type CreateWithStorage_1 = any
type InMemory_1 = any
type Wrap_1 = any
type map_5 = any
type ofList_1 = any
type sortInPlace_1 = any
type iter_4 = any
type head_3 = any
type tail_1 = any
type init_6 = any
type init_7 = any
type listEmpty_1 = any
type exists_4 = any
type Obsolete_1<T0> = any
type Get0_1 = any
type distinctBy_1 = any
type insufficientArg_1 = any
type take_1 = any
type initInfinite_1 = any
type nonNegative_1 = any
type insufficient_1 = any
type fold_1 = any
type tryFindIndex_3 = any
type iter_5 = any
type max_1 = any
type seqEmpty_1 = any
type forall_3 = any
type exists_5 = any
type Const_4 = any
type Const_5 = any
type UseAnimations_1 = any
type Play_1 = any
type Run_1 = any
type Actions_1 = any
type Finalize_1 = any
type Append_2 = any
type Append_3 = any
type Zero_1 = any
type Concat_2 = any
type Concat_3 = any
type List_1 = any
type get_Empty_2 = any
type Empty_4 = any
type Map_7 = any
type Def_1 = any
type Pack_1 = any
type Single_1 = any
type WhenDone_1 = any
type CubicInOut_1 = any
type CanAnimateEnter_1 = any
type CanAnimateExit_1 = any
type AnimateExit_1 = any
type AnimateChange_1 = any
type AnimateEnter_1 = any
type checkBounds2D_1 = any
type checkBounds_1 = any
type create2D_1 = any
type create_1 = any
type set2D_1 = any
type tryPick_1 = any
type filter_5 = any
type notPresent_1 = any
type pick_1 = any
type SetFlags_1 = any
type MapTreeReduce_1 = any
type Flags_1 = any
type New_17 = any
type HasExitAnim_1 = any
type GetExitAnim_1 = any
type GetAnim_1 = any
type HasEnterAnim_1 = any
type GetEnterAnim_1 = any
type HasChangeAnim_1 = any
type GetChangeAnim_1 = any
type Sync_2 = any
type getClass_1 = any
type setClass_1 = any
type clsRE_1 = any
type rhtml_1 = any
type rtagName_1 = any
type wrapMap_1 = any
type defaultWrap_1 = any
type rxhtmlTag_1 = any
type InsertAt_1 = any
type RemoveNode_1 = any
type WithTimeout_1 = any
type TryWith_1 = any
type TryFinally_1 = any
type Start_1 = any
type CreateElemNode_1 = any
type When_1 = any
type MarkDone_1 = any
type Map2Opt1_1 = any
type Map2Opt2_1 = any
type ValueAndForever_1 = any
type MarkForever_1 = any
type MarkReady_1 = any
type forall_4 = any
type StartTo_1 = any
type WhenReady_1 = any
type EnqueueSafe_1 = any
type Clear_1 = any
type Copy_1 = any
type Map3Opt1_1 = any
type Map3Opt2_1 = any
type Map3Opt3_1 = any
type Map3Opt4_1 = any
type Map3Opt5_1 = any
type Map3Opt6_1 = any
type Substring_1 = any
type Split_1 = any
type RegexEscape_1 = any
type SplitWith_1 = any
type forall_5 = any
type protect_1 = any
type mapInPlace_3 = any
type mapiInPlace_1 = any
type ArrayEnumerator_1 = any
type StringEnumerator_1 = any
type set_counter_1 = any
type counter_1 = any
type TryParse_3 = any
type TryParse_4 = any
type InsertDoc_1 = any
type InsertNode_1 = any
type New_18 = any
type get_Empty_3 = any
type FindAll_1 = any
type ComputeChangeAnim_1 = any
type ComputeEnterAnim_1 = any
type ComputeExitAnim_1 = any
type SyncElemNodesNextFrame_1 = any
type SyncElemNode_1 = any
type ToArray_3 = any
type Except_3 = any
type Filter_2 = any
type Intersect_2 = any
type SyncElement_1 = any
type Sync_3 = any
type AfterRender_2 = any
type CreateDelimitedElemNode_1 = any
type DoSyncElement_1 = any
type Iter_1 = any
type Except_4 = any
type DocChildren_1 = any
type Children_1 = any
type Map_8 = any
type MapAsync_5 = any
type checkCancel_1 = any
type New_19<T0> = any
type Register_1 = any
type cancel_1 = any
type observer_1 = any
type defCTS_1 = any
type UncaughtAsyncError_1 = any
type noneCT_1 = any
type StartWithContinuations_1 = any
type arrContains_1 = any
type OnError_1 = any
type ApplyValue_1 = any
type StringSet_1 = any
type StringGet_1 = any
type StringListSet_1 = any
type StringListGet_1 = any
type DateTimeSetUnchecked_1 = any
type DateTimeGetUnchecked_1 = any
type FileApplyValue_1 = any
type FileSetUnchecked_1 = any
type FileGetUnchecked_1 = any
type IntSetUnchecked_1 = any
type IntGetUnchecked_1 = any
type IntSetChecked_1 = any
type IntGetChecked_1 = any
type FloatSetUnchecked_1 = any
type FloatGetUnchecked_1 = any
type FloatSetChecked_1 = any
type FloatGetChecked_1 = any
type ConcatActions_1 = any
type ToArray_4 = any
type Prolong_1 = any
type Create_5 = any
type Filter_3 = any
type Except_5 = any
type ToArray_5 = any
type Intersect_3 = any
type New_20 = any
type Dequeue_1 = any
type isBlank_1 = any
type CreateUnchecked_1 = any
type TryParse_5 = any
type IsWhiteSpace_1 = any
type New_21<T0> = any
type forceLazy_1 = any
type cachedLazy_1 = any
