<script setup>
const props = defineProps(['modelValue'])
const emit = defineEmits(['update:modelValue'])

const handleSub = () => {
  if(props.modelValue > 1) {
      emit('update:modelValue', props.modelValue - 1)
  }
}

const handleAdd = () => {
  emit('update:modelValue', props.modelValue + 1)
}

</script>

<template>
  <div class="all">
      <div class="sub" @click="handleSub">-</div>
      <div class="number">{{props.modelValue}}</div>
      <div class="add" @click="handleAdd">+</div>
  </div>
</template>

<style scoped>
.all {
  display: flex;
  align-items: center;
  overflow: hidden;
}

.add, .sub {
  width: 30px;
  height: 30px;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #f5f5f5;
  border: 1px solid #ddd;
  border-radius: 4px;
  border: none;
  cursor: pointer;
  font-size: 16px;
  font-weight: bold;
  color: #666;
  transition: all 0.2s;
  user-select: none;
}

.add:hover, .sub:hover {
  background-color: #e8e8e8;
  color: #333;
}

.add:active, .sub:active {
  background-color: #ddd;
}

.number {
  width: 50px;
  height: 30px;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #fff;
  border-left: 1px solid #ddd;
  border-right: 1px solid #ddd;
  font-size: 14px;
  color: #333;
  user-select: none;
}

.sub {
  border-right: 1px solid #ddd;
}

.add {
  border-left: 1px solid #ddd;
}
</style>
