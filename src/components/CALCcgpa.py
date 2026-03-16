def calculate_cgpa():
    # Course data structured as (Course Name, Credits)
    courses = [
        # Semester I
        ("Foundation English", 3), ("Matrices and Calculus", 4), 
        ("Engineering Physics", 4), ("Fundamentals of EEE", 3), 
        ("Programming in C", 4), ("Computational Thinking", 2), 
        ("Heritage of Tamils", 1), ("NCC/NSS/NSO/YRC", 0),
        # Semester II
        ("Professional Communication", 3), ("Discrete Mathematics", 4), 
        ("Engineering Chemistry", 4), ("Engineering Drawing and 3D Modelling", 4), 
        ("Makerspace", 3), ("Tamils and Technology", 1), 
        ("Object Oriented Programming", 3), ("Audit Course I", 0),
        # Semester III
        ("Probability and Statistics", 4), ("Software Engineering", 3), 
        ("Data Structures", 5), ("Digital System Design", 5), 
        ("Java Programming", 5), ("Skill Development Course II", 1), 
        ("Standards - CSE", 1), ("Universal Human Values", 2)
    ]

    grade_map = {"S": 10, "A+": 9, "A": 8, "B+": 7, "B": 6, "C": 5, "U": 0}
    
    total_points = 0
    total_credits = 0

    print("Enter the grade (S, A+, A, B+, B, C, U) for each course:")
    
    for course_name, credits in courses:
        while True:
            grade = input(f"{course_name} ({credits} credits): ").upper()
            if grade in grade_map:
                total_points += grade_map[grade] * credits
                total_credits += credits
                break
            else:
                print("Invalid grade. Please enter S, A+, A, B+, B, C, or U.")

    if total_credits == 0:
        return 0.0
        
    cgpa = total_points / total_credits
    return round(cgpa, 2)

if __name__ == "__main__":
    final_cgpa = calculate_cgpa()
    print(f"\nYour cumulative CGPA is: {final_cgpa}")