class StackArray:
    def __init__(self, capacity):
        self.array = [None] * capacity
        self.top = -1  # Stack kosong
    def push(self, x):
        if self.top < len(self.array) - 1:
            self.top += 1
            self.array[self.top] = x
        else:
            print("Stack overflow!")
    def pop(self):
        if self.top >= 0:
            val = self.array[self.top]
            self.top -= 1
            return val
        else:
            print("Stack kosong!")
            return None
    def peek(self):
        return self.array[self.top] if self.top >= 0 else None
    def isEmpty(self):
        return self.top == -1
    def size(self):
        return self.top + 1