import { Component } from "solid-js"
import { useLanguage } from "@/context/language"
import { useLocal } from "@/context/local"
import { DialogSelectModel } from "./dialog-select-model"

export const DialogSelectAdvisorModel: Component = () => {
  const language = useLanguage()
  const local = useLocal()

  return <DialogSelectModel model={local.advisorModel} title={language.t("dialog.model.advisor.select.title")} />
}
